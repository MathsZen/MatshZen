import React, { useState } from 'react';
import { Search, Volume2, X } from 'lucide-react';
import {
  FORMULA_CATEGORIES,
  FORMULAS_DATA,
  type MathFormula,
} from '../data/formulasData';
import { FormulaDiagramSvg } from './ShapeGraphics';

interface FormulasScreenProps {
  onSpeak: (text: string) => void;
  onStopSpeaking: () => void;
}

export const FormulasScreen: React.FC<FormulasScreenProps> = ({
  onSpeak,
  onStopSpeaking,
}) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFormula, setSelectedFormula] = useState<MathFormula | null>(
    null,
  );

  const query = searchQuery.trim().toLowerCase();
  const filtered = FORMULAS_DATA.filter((f) => {
    const matchCat = activeCategory === 'All' || f.category === activeCategory;
    const matchSearch =
      !query ||
      f.name.toLowerCase().includes(query) ||
      f.category.toLowerCase().includes(query) ||
      f.formula.toLowerCase().includes(query) ||
      f.hindi.toLowerCase().includes(query);
    return matchCat && matchSearch;
  });

  const closeModal = () => {
    setSelectedFormula(null);
    onStopSpeaking();
  };

  return (
    <section aria-label="Formula Library" className="space-y-4">
      <div>
        <h2 className="text-2xl font-extrabold text-white">
          Formula <span className="text-[#C084FC]">Library</span>
        </h2>
        <p className="text-sm text-[#D5C5F5] mt-1">
          Sabhi zaroori Maths formulas Hindi explanation ke saath
        </p>
      </div>

      {/* Search Input */}
      <div className="relative max-w-xl">
        <Search
          className="w-4 h-4 text-[#C084FC] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search formula (e.g. Pythagoras, Volume, Profit)..."
          aria-label="Search formulas"
          className="w-full min-h-[44px] pl-11 pr-4 py-2.5 rounded-full border border-[#9B35FF]/45 bg-[#16083D]/85 text-white text-sm placeholder:text-[#D5C5F5]/60 focus:outline-none focus:border-[#C084FC]"
        />
      </div>

      {/* Category Filter Buttons */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {FORMULA_CATEGORIES.map((cat) => {
          const active = cat === activeCategory;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 min-h-[38px] px-3.5 py-1.5 rounded-full border text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                active
                  ? 'bg-gradient-to-br from-[#9B35FF] to-[#6519D9] border-[#C084FC] text-white shadow-[0_0_12px_rgba(155,53,255,0.45)]'
                  : 'bg-[#16083D]/85 border-[#C084FC]/35 text-[#D5C5F5] hover:text-white'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Formulas Grid */}
      {filtered.length === 0 ? (
        <div className="glass-card rounded-2xl p-6 text-center text-sm text-[#D5C5F5]">
          Koi matching formula nahi mila. Doosra keyword try karein!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filtered.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setSelectedFormula(f)}
              className="glass-card rounded-2xl p-4 text-left flex flex-col justify-between gap-2.5 cursor-pointer hover:border-[#FFD95C]/65 active:scale-[0.98] transition"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                  <span className="font-semibold text-[#C084FC]">
                    {f.category}
                  </span>
                  <span className="font-bold text-[#FFD95C]">
                    Tap to learn →
                  </span>
                </div>
                <h3 className="text-base font-bold text-white mb-2">
                  {f.name}
                </h3>
                <div className="font-math rounded-xl bg-[#08051F]/75 border border-[#FFD95C]/30 px-3 py-2.5 text-center text-sm sm:text-base font-bold text-[#FFD95C]">
                  {f.formula}
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[#D5C5F5] leading-relaxed">
                {f.hindi}
              </p>
            </button>
          ))}
        </div>
      )}

      {/* Formula Detail Modal */}
      {selectedFormula && (
        <div
          className="fixed inset-0 z-50 bg-[#08051F]/85 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="formula-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="glass-card w-full max-w-md max-h-[90dvh] overflow-y-auto rounded-3xl p-5 relative">
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close formula details"
              className="sticky top-0 float-right z-10 w-9 h-9 rounded-full border border-[#C084FC]/45 bg-[#08051F]/90 text-white flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>

            <p className="text-xs font-extrabold text-[#FFD95C] mb-1">
              {selectedFormula.category}
            </p>
            <h3
              id="formula-modal-title"
              className="text-2xl font-extrabold text-white mb-3 pr-8"
            >
              {selectedFormula.name}
            </h3>

            <div className="font-math rounded-xl bg-[#08051F]/85 border border-[#FFD95C] px-3.5 py-3 text-center text-base font-bold text-[#FFD95C] mb-3">
              {selectedFormula.formula}
            </div>

            <div className="rounded-xl bg-[#08051F]/55 border border-[#C084FC]/30 p-3 flex justify-center mb-4">
              <FormulaDiagramSvg id={selectedFormula.id} />
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <h4 className="text-sm font-bold text-[#C084FC]">
                    Hindi Explanation
                  </h4>
                  <button
                    type="button"
                    onClick={() =>
                      onSpeak(
                        `${selectedFormula.name}. Formula hai: ${selectedFormula.formula}. ${selectedFormula.hindi}`,
                      )
                    }
                    className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 rounded-full border border-[#C084FC] bg-[#9B35FF]/25 text-white text-xs font-bold active:scale-95 transition"
                  >
                    <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Suno</span>
                  </button>
                </div>
                <p className="text-sm text-white leading-relaxed">
                  {selectedFormula.hindi}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-bold text-[#C084FC] mb-1.5">
                  Solved Example
                </h4>
                <div className="rounded-xl bg-[#08051F]/75 border border-[#9B35FF]/35 p-3 space-y-1.5">
                  <div className="font-math text-sm text-[#D5C5F5] leading-relaxed">
                    {selectedFormula.example}
                  </div>
                  <div className="font-math text-sm font-extrabold text-[#FFD95C]">
                    {selectedFormula.answer}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
