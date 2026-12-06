import React, { useState } from 'react';
import { InfinityLogo } from './InfinityLogo';

const MAIN_FEATURES = [
  'Smart Maths Solver.',
  'Interactive 2D and 3D Shapes.',
  'Mathematics Formula Library.',
  'Hindi Professor Voice.',
  'Student-friendly interface.',
];

export const AboutScreen: React.FC = () => {
  const [devRevealed, setDevRevealed] = useState(false);

  return (
    <section aria-label="About MathZen" className="space-y-4 max-w-3xl mx-auto">
      <div>
        <h2 className="text-2xl font-extrabold text-white">
          About <span className="text-[#C084FC]">MathZen</span>
        </h2>
        <p className="text-sm text-[#D5C5F5] mt-1">
          Math ab hoga bilkul Easy!
        </p>
      </div>

      {/* 1. MathZen Introduction */}
      <div className="glass-card rounded-[22px] p-5 space-y-2.5">
        <div className="flex items-center gap-3 mb-1">
          <InfinityLogo className="w-12 h-7 drop-shadow-[0_0_10px_rgba(155,53,255,0.7)]" />
          <div>
            <h3 className="text-xl font-extrabold text-white">MathZen</h3>
            <span className="text-xs font-semibold text-[#FFD95C]">
              Interactive Maths Learning App
            </span>
          </div>
        </div>
        <p className="text-sm text-[#D5C5F5] leading-relaxed">
          MathZen ek interactive Mathematics Learning App hai jo students ko
          Maths ko easy, interesting aur fun tareeke se seekhne mein madad karti
          hai.
        </p>
        <p className="text-sm text-[#D5C5F5] leading-relaxed">
          Yahan students calculations solve kar sakte hain, different shapes
          explore kar sakte hain aur important mathematical formulas seekh sakte
          hain.
        </p>
      </div>

      {/* 2. Developer Option */}
      <div className="glass-card rounded-[22px] p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-[#C084FC]">Developer</h3>
            <p className="text-xs text-[#D5C5F5]">
              Tap below to reveal app creator
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDevRevealed((prev) => !prev)}
            aria-expanded={devRevealed}
            className="min-h-[42px] px-5 py-2 rounded-full border border-[#C084FC] bg-gradient-to-br from-[#9B35FF] to-[#6519D9] text-white text-sm font-bold shadow-[0_0_16px_rgba(155,53,255,0.45)] active:scale-95 transition cursor-pointer"
          >
            Developer
          </button>
        </div>

        {devRevealed && (
          <div className="mt-3.5 rounded-xl bg-[#08051F]/80 border border-[#FFD95C] py-3 px-4 text-center text-base font-extrabold text-[#FFD95C] shadow-[0_0_18px_rgba(255,217,92,0.22)]">
            Made by Devarsh ✨
          </div>
        )}
      </div>

      {/* 3. Main Features */}
      <div className="glass-card rounded-[22px] p-5">
        <h3 className="text-base font-bold text-[#C084FC] mb-3">
          Main Features
        </h3>
        <ul className="space-y-2 text-sm text-white">
          {MAIN_FEATURES.map((feat) => (
            <li key={feat} className="flex items-center gap-2.5">
              <span
                className="w-2 h-2 rounded-full bg-[#FFD95C] shrink-0"
                aria-hidden="true"
              />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 4. Thank You Section */}
      <div className="glass-card rounded-[22px] p-5">
        <h3 className="text-base font-bold text-[#C084FC] mb-1.5">
          Thank You! 💜
        </h3>
        <p className="text-sm text-[#D5C5F5] leading-relaxed">
          MathZen use karne ke liye aapka bahut-bahut shukriya! Roz thoda
          practice karein aur Maths ko apna favourite subject banayein.
        </p>
      </div>

      {/* 5. Footer */}
      <footer className="text-center py-4 flex flex-col items-center gap-2">
        <div className="text-sm font-bold text-[#D5C5F5]">Made by Devarsh</div>
        <a
          href="https://instagram.com/whx.chx"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 min-h-[40px] px-4 py-1.5 rounded-full bg-[#321078]/60 border border-[#C084FC]/35 text-[#FFD95C] text-sm font-bold hover:border-[#FFD95C]"
        >
          <svg
            viewBox="0 0 24 24"
            className="w-4 h-4"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"
            />
          </svg>
          <span>@whx.chx</span>
        </a>
      </footer>
    </section>
  );
};
