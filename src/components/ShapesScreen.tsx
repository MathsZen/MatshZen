import React, { useEffect, useRef, useState } from 'react';
import { Volume2, X } from 'lucide-react';
import { SHAPES_DATA, type MathShape } from '../data/shapesData';
import { attachInteractive3DCanvas } from '../utils/shapes3D';
import { ShapePreviewThumb } from './ShapeGraphics';

type ShapeFilter = 'all' | '2D' | '3D';

interface ShapesScreenProps {
  onSpeak: (text: string) => void;
  onStopSpeaking: () => void;
}

export const ShapesScreen: React.FC<ShapesScreenProps> = ({
  onSpeak,
  onStopSpeaking,
}) => {
  const [filter, setFilter] = useState<ShapeFilter>('all');
  const [selectedShape, setSelectedShape] = useState<MathShape | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const visibleShapes = SHAPES_DATA.filter(
    (s) => filter === 'all' || s.type === filter,
  );

  useEffect(() => {
    if (!selectedShape || !canvasRef.current) return;
    const cleanup = attachInteractive3DCanvas(canvasRef.current, selectedShape);
    return () => {
      cleanup();
    };
  }, [selectedShape]);

  const closeModal = () => {
    setSelectedShape(null);
    onStopSpeaking();
  };

  return (
    <section aria-label="Interactive Shapes" className="space-y-4">
      <div>
        <h2 className="text-2xl font-extrabold text-white">
          Interactive <span className="text-[#C084FC]">Shapes</span>
        </h2>
        <p className="text-sm text-[#D5C5F5] mt-1">
          2D aur 3D geometry ko ghumakar dekho aur seekho
        </p>
      </div>

      {/* Filter Segmented Control */}
      <div
        className="flex gap-2 max-w-md"
        role="tablist"
        aria-label="Shape Type Filter"
      >
        {(
          [
            { key: 'all', label: 'All (26)' },
            { key: '2D', label: '2D Shapes (15)' },
            { key: '3D', label: '3D Shapes (11)' },
          ] as const
        ).map((tab) => {
          const active = filter === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(tab.key)}
              className={`flex-1 min-h-[42px] px-3 py-2 rounded-full border text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                active
                  ? 'bg-gradient-to-br from-[#9B35FF] to-[#6519D9] border-[#C084FC] text-white shadow-[0_0_14px_rgba(155,53,255,0.45)]'
                  : 'bg-[#16083D]/85 border-[#C084FC]/35 text-[#D5C5F5] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Shapes Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {visibleShapes.map((shape) => (
          <button
            key={shape.id}
            type="button"
            onClick={() => setSelectedShape(shape)}
            className="glass-card rounded-2xl p-4 flex flex-col items-center text-center cursor-pointer hover:border-[#FFD95C]/65 active:scale-95 transition"
          >
            <div className="w-full flex justify-end mb-1">
              <span className="text-[11px] font-bold text-[#FFD95C]">
                {shape.type}
              </span>
            </div>
            <div className="w-20 h-20 flex items-center justify-center mb-2">
              <ShapePreviewThumb id={shape.id} />
            </div>
            <div className="text-sm font-bold text-white">{shape.name}</div>
          </button>
        ))}
      </div>

      {/* Shape Detail Modal */}
      {selectedShape && (
        <div
          className="fixed inset-0 z-50 bg-[#08051F]/85 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="shape-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="glass-card w-full max-w-lg max-h-[90dvh] overflow-y-auto rounded-3xl p-5 relative">
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close shape details"
              className="sticky top-0 float-right z-10 w-9 h-9 rounded-full border border-[#C084FC]/45 bg-[#08051F]/90 text-white flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-col sm:flex-row gap-4 items-center mb-4">
              <div
                className="w-full sm:w-56 flex flex-col items-center rounded-2xl border border-[#C084FC]/35 p-2"
                style={{
                  background:
                    'radial-gradient(circle, rgba(155, 53, 255, 0.24), rgba(8, 5, 31, 0.85))',
                }}
              >
                <canvas
                  ref={canvasRef}
                  width={300}
                  height={240}
                  className="w-full max-w-[230px] h-auto touch-none cursor-grab active:cursor-grabbing"
                />
                <span className="text-[11px] text-[#D5C5F5] mt-1">
                  Drag to rotate 3D model
                </span>
              </div>

              <div className="flex-1 w-full">
                <p className="text-xs font-extrabold text-[#FFD95C] tracking-wide mb-1">
                  {selectedShape.type} SHAPE
                </p>
                <h3
                  id="shape-modal-title"
                  className="text-2xl font-extrabold text-white mb-3"
                >
                  {selectedShape.name}
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {selectedShape.stats.map((st) => (
                    <div
                      key={st.label}
                      className="rounded-xl bg-[#08051F]/75 border border-[#9B35FF]/35 px-2 py-2 text-center"
                    >
                      <strong className="block font-math text-sm text-[#FFD95C]">
                        {st.value}
                      </strong>
                      <span className="text-[11px] text-[#D5C5F5]">
                        {st.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-bold text-[#C084FC] mb-1.5">
                  Important Properties
                </h4>
                <ul className="list-disc pl-5 space-y-1 text-sm text-[#D5C5F5]">
                  {selectedShape.properties.map((p, idx) => (
                    <li key={idx}>{p}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-bold text-[#C084FC] mb-1.5">
                  Mathematical Formulas
                </h4>
                <div className="font-math rounded-xl bg-[#08051F]/75 border border-[#FFD95C]/35 px-3.5 py-2.5 text-sm font-bold text-[#FFD95C]">
                  {selectedShape.formulas}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <h4 className="text-sm font-bold text-[#C084FC]">
                    Professor Explanation
                  </h4>
                  <button
                    type="button"
                    onClick={() =>
                      onSpeak(
                        `${selectedShape.name}, yeh ek ${selectedShape.type} shape hai. ${selectedShape.description}`,
                      )
                    }
                    className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 rounded-full border border-[#C084FC] bg-[#9B35FF]/25 text-white text-xs font-bold active:scale-95 transition"
                  >
                    <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Suno</span>
                  </button>
                </div>
                <p className="text-sm text-white leading-relaxed">
                  {selectedShape.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
