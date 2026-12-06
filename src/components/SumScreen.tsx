import React, { useState } from 'react';
import { AlertCircle, Check, Volume2 } from 'lucide-react';

type OperationKey = 'add' | 'sub' | 'mul' | 'div' | 'sqrt' | 'pct';

interface OpConfig {
  key: OperationKey;
  badge: string;
  label: string;
  hint: string;
  symbol: string;
  label1: string;
  label2: string;
  ph1: string;
  ph2: string;
  singleInput: boolean;
}

const OP_CONFIGS: OpConfig[] = [
  {
    key: 'add',
    badge: 'Addition (+)',
    label: 'Addition',
    hint: 'Example: 25 + 17 = 42',
    symbol: '+',
    label1: 'First Number',
    label2: 'Second Number',
    ph1: '25',
    ph2: '17',
    singleInput: false,
  },
  {
    key: 'sub',
    badge: 'Subtraction (−)',
    label: 'Subtraction',
    hint: 'Example: 50 − 12 = 38',
    symbol: '−',
    label1: 'First Number',
    label2: 'Second Number',
    ph1: '50',
    ph2: '12',
    singleInput: false,
  },
  {
    key: 'mul',
    badge: 'Multiplication (×)',
    label: 'Multiplication',
    hint: 'Example: 8 × 7 = 56',
    symbol: '×',
    label1: 'First Number',
    label2: 'Second Number',
    ph1: '8',
    ph2: '7',
    singleInput: false,
  },
  {
    key: 'div',
    badge: 'Division (÷)',
    label: 'Division',
    hint: 'Example: 81 ÷ 9 = 9',
    symbol: '÷',
    label1: 'Dividend',
    label2: 'Divisor',
    ph1: '81',
    ph2: '9',
    singleInput: false,
  },
  {
    key: 'sqrt',
    badge: 'Square Root (√)',
    label: 'Square Root',
    hint: 'Example: √64 = 8',
    symbol: '√',
    label1: 'Enter Number (≥ 0)',
    label2: '',
    ph1: '64',
    ph2: '',
    singleInput: true,
  },
  {
    key: 'pct',
    badge: 'Percentage (%)',
    label: 'Percentage',
    hint: 'Example: 20% of 150 = 30',
    symbol: '% of',
    label1: 'Percentage (%)',
    label2: 'Total Number',
    ph1: '20',
    ph2: '150',
    singleInput: false,
  },
];

interface SumSolution {
  answer: string;
  steps: string[];
  speechText: string;
}

interface SumScreenProps {
  onSpeak: (text: string) => void;
}

function formatCleanNumber(n: number): string {
  if (!Number.isFinite(n)) return 'Undefined';
  return String(Number(n.toPrecision(12)));
}

export const SumScreen: React.FC<SumScreenProps> = ({ onSpeak }) => {
  const [currentOp, setCurrentOp] = useState<OperationKey>('add');
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [solution, setSolution] = useState<SumSolution | null>(null);

  const cfg = OP_CONFIGS.find((o) => o.key === currentOp) ?? OP_CONFIGS[0];

  const handleSelectOp = (op: OperationKey) => {
    setCurrentOp(op);
    setNum1('');
    setNum2('');
    setError(null);
    setSolution(null);
  };

  const handleSolve = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const raw1 = num1.trim();
    const raw2 = num2.trim();
    const n1 = parseFloat(raw1);
    const n2 = parseFloat(raw2);

    if (raw1 === '' || Number.isNaN(n1)) {
      setError('Kripya pehla valid number enter karein.');
      setSolution(null);
      return;
    }
    if (!cfg.singleInput && (raw2 === '' || Number.isNaN(n2))) {
      setError('Kripya doosra valid number enter karein.');
      setSolution(null);
      return;
    }

    let answer = '';
    let steps: string[] = [];
    let speechText = '';

    switch (currentOp) {
      case 'add':
        answer = formatCleanNumber(n1 + n2);
        steps = [
          `Pehla number = ${n1} aur Doosra number = ${n2}.`,
          `Dono numbers ko jodein: ${n1} + ${n2}.`,
          `Final Answer = ${answer}.`,
        ];
        speechText = `${n1} plus ${n2} equals ${answer}.`;
        break;
      case 'sub':
        answer = formatCleanNumber(n1 - n2);
        steps = [
          `Pehla number = ${n1} aur ghatane wala number = ${n2}.`,
          `${n1} mein se ${n2} ghatayein: ${n1} − ${n2}.`,
          `Final Answer = ${answer}.`,
        ];
        speechText = `${n1} minus ${n2} equals ${answer}.`;
        break;
      case 'mul':
        answer = formatCleanNumber(n1 * n2);
        steps = [
          `Numbers hain ${n1} aur ${n2}.`,
          `${n1} ko ${n2} se multiply karein: ${n1} × ${n2}.`,
          `Final Answer = ${answer}.`,
        ];
        speechText = `${n1} multiplied by ${n2} equals ${answer}.`;
        break;
      case 'div':
        if (n2 === 0) {
          setError(
            'Division by zero allowed nahi hai! Divisor 0 nahi ho sakta.',
          );
          setSolution(null);
          onSpeak('Kisi bhi number ko zero se divide nahi kar sakte.');
          return;
        }
        answer = formatCleanNumber(n1 / n2);
        steps = [
          `Dividend = ${n1} aur Divisor = ${n2}.`,
          `${n1} ko ${n2} se divide karein: ${n1} ÷ ${n2}.`,
          `Final Answer = ${answer}.`,
        ];
        speechText = `${n1} divided by ${n2} equals ${answer}.`;
        break;
      case 'sqrt':
        if (n1 < 0) {
          setError(
            'Negative number ka real square root nahi hota hai. 0 ya positive number daalein.',
          );
          setSolution(null);
          onSpeak('Negative number ka real square root nahi hota.');
          return;
        }
        answer = formatCleanNumber(Math.sqrt(n1));
        steps = [
          `Diya gaya number = ${n1}.`,
          `Aisa number dhoondhein jise khud se multiply karne par ${n1} aaye.`,
          `√${n1} = ${answer} (kyunki ${answer} × ${answer} ≈ ${n1}).`,
        ];
        speechText = `Square root of ${n1} is ${answer}.`;
        break;
      case 'pct': {
        const part = (n1 / 100) * n2;
        answer = formatCleanNumber(part);
        steps = [
          'Formula: (Percentage ÷ 100) × Total Number.',
          `(${n1} ÷ 100) × ${n2} = ${formatCleanNumber(n1 / 100)} × ${n2}.`,
          `${n1}% of ${n2} = ${answer}.`,
        ];
        speechText = `${n1} percent of ${n2} equals ${answer}.`;
        break;
      }
    }

    setSolution({ answer, steps, speechText });
  };

  return (
    <section aria-label="Smart Maths Solver" className="space-y-4">
      <div>
        <h2 className="text-2xl font-extrabold text-white">
          Smart Maths <span className="text-[#C084FC]">Solver</span>
        </h2>
        <p className="text-sm text-[#D5C5F5] mt-1">
          Operation chuno aur step-by-step solution paao
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* 6 Large Operation Cards */}
        <div className="lg:col-span-5 grid grid-cols-3 lg:grid-cols-2 gap-2.5">
          {OP_CONFIGS.map((op) => {
            const active = op.key === currentOp;
            return (
              <button
                key={op.key}
                type="button"
                onClick={() => handleSelectOp(op.key)}
                className={`flex flex-col items-center justify-center gap-1 min-h-[78px] px-2 py-3.5 rounded-2xl border transition active:scale-95 cursor-pointer ${
                  active
                    ? 'border-[#C084FC] bg-gradient-to-br from-[#541BC6] to-[#2B0D6B] shadow-[0_0_20px_rgba(155,53,255,0.5)]'
                    : 'border-[#9B35FF]/35 bg-gradient-to-br from-[#321078]/75 to-[#16083D]/95 hover:border-[#C084FC]/60'
                }`}
              >
                <span className="font-math text-2xl font-bold text-[#FFD95C] leading-none">
                  {op.symbol === '% of' ? '%' : op.symbol}
                </span>
                <span
                  className={`text-xs font-semibold ${
                    active ? 'text-white' : 'text-[#D5C5F5]'
                  }`}
                >
                  {op.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Solver Input & Output Card */}
        <div className="lg:col-span-7 glass-card rounded-[22px] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="text-sm font-bold text-[#C084FC]">
              {cfg.badge}
            </span>
            <span className="font-math text-xs font-semibold text-[#FFD95C]">
              {cfg.hint}
            </span>
          </div>

          <form onSubmit={handleSolve} noValidate className="space-y-4">
            <div className="flex items-end gap-3">
              <div className="flex-1 flex flex-col gap-1.5">
                <label
                  htmlFor="sum-num1"
                  className="text-xs font-semibold text-[#D5C5F5]"
                >
                  {cfg.label1}
                </label>
                <input
                  id="sum-num1"
                  type="number"
                  step="any"
                  inputMode="decimal"
                  value={num1}
                  onChange={(e) => setNum1(e.target.value)}
                  placeholder={cfg.ph1}
                  className="font-math w-full min-h-[50px] px-3 py-2.5 rounded-xl border border-[#C084FC]/45 bg-[#08051F]/85 text-white text-lg font-bold text-center focus:outline-none focus:border-[#FFD95C]"
                />
              </div>

              <div className="font-math text-xl font-bold text-[#FFD95C] pb-3 shrink-0">
                {cfg.symbol}
              </div>

              {!cfg.singleInput && (
                <div className="flex-1 flex flex-col gap-1.5">
                  <label
                    htmlFor="sum-num2"
                    className="text-xs font-semibold text-[#D5C5F5]"
                  >
                    {cfg.label2}
                  </label>
                  <input
                    id="sum-num2"
                    type="number"
                    step="any"
                    inputMode="decimal"
                    value={num2}
                    onChange={(e) => setNum2(e.target.value)}
                    placeholder={cfg.ph2}
                    className="font-math w-full min-h-[50px] px-3 py-2.5 rounded-xl border border-[#C084FC]/45 bg-[#08051F]/85 text-white text-lg font-bold text-center focus:outline-none focus:border-[#FFD95C]"
                  />
                </div>
              )}
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 px-3 py-2.5 rounded-xl bg-[#FF6B8B]/15 border border-[#FF6B8B] text-[#FFD2DC] text-xs"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full min-h-[48px] px-5 py-3 rounded-2xl bg-gradient-to-br from-[#9B35FF] to-[#6519D9] text-white text-base font-extrabold flex items-center justify-center gap-2 shadow-[0_6px_22px_rgba(155,53,255,0.5)] active:scale-[0.98] transition cursor-pointer"
            >
              <span>Solve</span>
              <Check className="w-5 h-5" aria-hidden="true" />
            </button>
          </form>

          {solution && (
            <div className="mt-5 pt-5 border-t border-[#C084FC]/25 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-[#D5C5F5]">
                    Correct Answer
                  </span>
                  <div className="font-math text-3xl font-extrabold text-[#FFD95C] leading-tight">
                    {solution.answer}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onSpeak(solution.speechText)}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full border border-[#C084FC] bg-[#9B35FF]/25 text-white text-xs font-bold active:scale-95 transition"
                >
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                  <span>Speak</span>
                </button>
              </div>

              <div className="rounded-xl bg-[#08051F]/70 border border-[#9B35FF]/30 p-3.5">
                <div className="text-xs font-bold text-[#C084FC] mb-1.5">
                  Calculation Steps:
                </div>
                <ol className="list-decimal pl-5 space-y-1 text-sm text-[#D5C5F5]">
                  {solution.steps.map((step, i) => (
                    <li key={i} className="font-math">
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
