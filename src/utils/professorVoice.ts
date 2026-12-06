export interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onstart: (() => void) | null;
  onresult: ((e: { results?: ArrayLike<ArrayLike<{ transcript?: string }>> }) => void) | null;
  onerror: ((e: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function isVoiceRecognitionSupported(): boolean {
  return Boolean(getSpeechRecognitionCtor());
}

export function pickIndianHindiMaleVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  if (!voices.length) return null;

  const hindiVoices = voices.filter(
    (v) => /^hi(-|_)?IN/i.test(v.lang) || /hindi/i.test(v.name),
  );
  const maleHint = (v: SpeechSynthesisVoice) =>
    /(male|rishi|hemant|madhur|prabhat|amit|google हिन्दी|neeraj)/i.test(v.name) &&
    !/(female|lekha|swara|heera|kalpana)/i.test(v.name);

  return (
    hindiVoices.find(maleHint) ||
    hindiVoices[0] ||
    voices.find(
      (v) => /en-IN/i.test(v.lang) && !/female|veena|raveena/i.test(v.name),
    ) ||
    voices.find((v) => /en-IN/i.test(v.lang)) ||
    voices[0]
  );
}

export function cleanMathSpeech(text: string): string {
  return String(text)
    .replace(/²/g, ' square')
    .replace(/³/g, ' cube')
    .replace(/π/g, ' pi ')
    .replace(/√/g, ' square root of ')
    .replace(/×/g, ' into ')
    .replace(/÷/g, ' divided by ')
    .replace(/−/g, ' minus ')
    .replace(/=/g, ' equals ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function speakProfessorText(
  text: string,
  muted: boolean,
  onStart?: () => void,
  onEnd?: () => void,
): boolean {
  if (muted || typeof window === 'undefined' || !('speechSynthesis' in window) || !text) {
    onEnd?.();
    return false;
  }

  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(cleanMathSpeech(text));
    const voice = pickIndianHindiMaleVoice();
    if (voice) utter.voice = voice;
    utter.lang = voice?.lang || 'hi-IN';
    utter.rate = 0.98;
    utter.pitch = 0.94;

    utter.onstart = () => onStart?.();
    utter.onend = () => onEnd?.();
    utter.onerror = () => onEnd?.();

    window.speechSynthesis.speak(utter);
    return true;
  } catch {
    onEnd?.();
    return false;
  }
}

export function stopProfessorSpeech(onEnd?: () => void): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  onEnd?.();
}

export function listenOnceHindi({
  onStart,
  onResult,
  onError,
  onEnd,
}: {
  onStart?: () => void;
  onResult?: (transcript: string) => void;
  onError?: (err: string) => void;
  onEnd?: () => void;
}): SpeechRecognitionLike | null {
  const Ctor = getSpeechRecognitionCtor();
  if (!Ctor) {
    onError?.('not-supported');
    return null;
  }

  const recognition = new Ctor();
  recognition.lang = 'hi-IN';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => onStart?.();
  recognition.onresult = (e) => {
    const transcript = e.results?.[0]?.[0]?.transcript || '';
    onResult?.(transcript);
  };
  recognition.onerror = (e) => onError?.(e.error || 'error');
  recognition.onend = () => onEnd?.();
  recognition.start();
  return recognition;
}

export interface LocalReplyResult {
  reply: string;
  matchedSpecific: boolean;
}

export function generateLocalReply(rawQuery: string): LocalReplyResult {
  const q = (rawQuery || '').trim().toLowerCase();
  if (!q) {
    return {
      reply: 'Beta, apna Maths sawal likho ya mic dabakar poochho!',
      matchedSpecific: true,
    };
  }

  // 1. Direct arithmetic detection
  const pctMatch = q.match(
    /(-?\d+(?:\.\d+)?)\s*%\s*(?:of|ka)?\s*(-?\d+(?:\.\d+)?)/i,
  );
  if (pctMatch) {
    const p = parseFloat(pctMatch[1]);
    const base = parseFloat(pctMatch[2]);
    const ans = Number(((p / 100) * base).toPrecision(12));
    return {
      reply: `${p}% of ${base} nikalne ke liye (${p} ÷ 100) × ${base} karte hain. Answer hai ${ans}!`,
      matchedSpecific: true,
    };
  }

  const sqrtMatch = q.match(
    /(?:√|sqrt|square root(?:\s*of)?)\s*(-?\d+(?:\.\d+)?)/i,
  );
  if (sqrtMatch) {
    const n = parseFloat(sqrtMatch[1]);
    if (n < 0) {
      return {
        reply: 'Negative number ka real square root nahi hota hai beta.',
        matchedSpecific: true,
      };
    }
    const ans = Number(Math.sqrt(n).toPrecision(12));
    return {
      reply: `√${n} ka square root ${ans} hota hai, kyunki ${ans} × ${ans} = ${n}.`,
      matchedSpecific: true,
    };
  }

  const exprMatch = q.match(
    /(-?\d+(?:\.\d+)?)\s*([+\-×*÷/])\s*(-?\d+(?:\.\d+)?)/,
  );
  if (exprMatch) {
    const a = parseFloat(exprMatch[1]);
    const op = exprMatch[2];
    const b = parseFloat(exprMatch[3]);
    if ((op === '/' || op === '÷') && b === 0) {
      return {
        reply: 'Kisi bhi number ko 0 se divide nahi kiya ja sakta (Undefined).',
        matchedSpecific: true,
      };
    }
    let res: number;
    if (op === '+') res = a + b;
    else if (op === '-') res = a - b;
    else if (op === '*' || op === '×') res = a * b;
    else res = a / b;
    res = Number(res.toPrecision(12));
    return {
      reply: `${a} ${op} ${b} ka answer ${res} hota hai. Aap Sum section mein iske poore steps bhi dekh sakte hain!`,
      matchedSpecific: true,
    };
  }

  // 2. Topic knowledge base
  if (q.includes('pythagoras') || q.includes('hypotenuse')) {
    return {
      reply:
        'Pythagoras theorem kehta hai ki right angled triangle mein a² + b² = c² hota hai, jahan c sabse lambi side (hypotenuse) hoti hai.',
      matchedSpecific: true,
    };
  }
  if (q.includes('circle') || q.includes('circumference')) {
    return {
      reply:
        'Circle ka area πr² aur circumference 2πr hota hai, jahan r circle ki radius hai aur π ≈ 3.14.',
      matchedSpecific: true,
    };
  }
  if (q.includes('cube') && q.includes('cuboid')) {
    return {
      reply:
        'Cube ke sabhi 6 faces equal squares hote hain (Volume = a³), jabki Cuboid ke faces rectangles hote hain (Volume = l × b × h).',
      matchedSpecific: true,
    };
  }
  if (q.includes('cube')) {
    return {
      reply:
        'Cube ek 3D shape hai jiske 6 square faces, 12 edges aur 8 vertices hote hain. Iska volume a³ hota hai.',
      matchedSpecific: true,
    };
  }
  if (q.includes('triangle')) {
    return {
      reply:
        'Triangle ek 3-sided shape hai jiske teenon angles ka sum 180° hota hai. Area = ½ × base × height.',
      matchedSpecific: true,
    };
  }
  if (q.includes('trigonometry') || q.includes('sin') || q.includes('cos')) {
    return {
      reply:
        'Trigonometry right-angled triangle ke angles aur sides ka relation batati hai: sin θ = Perpendicular / Hypotenuse, cos θ = Base / Hypotenuse.',
      matchedSpecific: true,
    };
  }
  if (q.includes('algebra') || q.includes('a+b')) {
    return {
      reply:
        'Algebra ka sabse famous formula hai (a + b)² = a² + 2ab + b², aur (a − b)² = a² − 2ab + b².',
      matchedSpecific: true,
    };
  }
  if (q.includes('profit') || q.includes('loss')) {
    return {
      reply:
        'Agar Selling Price (SP) Cost Price (CP) se zyada hai toh Profit = SP − CP hota hai. Loss tab hota hai jab CP > SP.',
      matchedSpecific: true,
    };
  }
  if (q.includes('speed') || q.includes('distance') || q.includes('time')) {
    return {
      reply:
        'Yaad rakho simple formula: Speed = Distance ÷ Time, aur Distance = Speed × Time.',
      matchedSpecific: true,
    };
  }
  if (
    q.includes('hello') ||
    q.includes('hi') ||
    q.includes('namaste') ||
    q === 'sir'
  ) {
    return {
      reply:
        'Namaste student! Main hoon aapka MathZen Professor. Math ab hoga bilkul Easy! Koi bhi formula, shape ya calculation poochho.',
      matchedSpecific: true,
    };
  }
  if (q.includes('devarsh') || q.includes('kisne banaya')) {
    return {
      reply:
        'MathZen app ko Devarsh ne banaya hai taaki students ko Maths easy aur fun lage!',
      matchedSpecific: true,
    };
  }

  return {
    reply:
      'Bahut achha sawal hai! Is topic ke liye aap neeche Sum solver, 3D Shapes gallery ya Formulas library bhi check kar sakte hain. Agar koi calculation solve karni hai toh likho jaise "25 + 17" ya "20% of 150".',
    matchedSpecific: false,
  };
}
