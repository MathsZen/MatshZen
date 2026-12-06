import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Box,
  Calculator,
  Home,
  Info,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { InfinityLogo } from './components/InfinityLogo';
import { HomeScreen } from './components/HomeScreen';
import { SumScreen } from './components/SumScreen';
import { ShapesScreen } from './components/ShapesScreen';
import { FormulasScreen } from './components/FormulasScreen';
import { AboutScreen } from './components/AboutScreen';
import { OfflineIndicator, PWAInstallButton } from './components/PWAControls';
import {
  pickIndianHindiMaleVoice,
  speakProfessorText,
  stopProfessorSpeech,
} from './utils/professorVoice';

type ScreenKey = 'home' | 'sum' | 'shapes' | 'formulas' | 'about';

const NAV_ITEMS: Array<{
  key: ScreenKey;
  label: string;
  Icon: React.FC<{ className?: string }>;
}> = [
  { key: 'home', label: 'Home', Icon: Home },
  { key: 'sum', label: 'Sum', Icon: Calculator },
  { key: 'shapes', label: 'Shapes', Icon: Box },
  { key: 'formulas', label: 'Formulas', Icon: BookOpen },
  { key: 'about', label: 'About', Icon: Info },
];

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenKey>('home');
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [splashPhase, setSplashPhase] = useState<'visible' | 'fading' | 'gone'>(
    'visible',
  );

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setSplashPhase('fading'), 800);
    const hideTimer = window.setTimeout(() => setSplashPhase('gone'), 1250);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      pickIndianHindiMaleVoice();
      window.speechSynthesis.onvoiceschanged = () => {
        pickIndianHindiMaleVoice();
      };
    }
  }, []);

  const handleSpeak = (text: string) => {
    speakProfessorText(
      text,
      isMuted,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false),
    );
  };

  const handleStopSpeaking = () => {
    stopProfessorSpeech(() => setIsSpeaking(false));
  };

  const toggleVoice = () => {
    setIsMuted((prev) => {
      const next = !prev;
      if (next) handleStopSpeaking();
      return next;
    });
  };

  const switchScreen = (key: ScreenKey) => {
    setActiveScreen(key);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className="min-h-dvh relative text-white pb-20 md:pb-10"
      style={{
        background:
          'linear-gradient(180deg, #0D062C 0%, #08051F 45%, #07041A 100%)',
      }}
    >
      {/* Splash Screen */}
      {splashPhase !== 'gone' && (
        <div
          aria-hidden="true"
          className={`fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-400 ${
            splashPhase === 'fading'
              ? 'opacity-0 pointer-events-none'
              : 'opacity-100'
          }`}
          style={{
            background:
              'radial-gradient(circle at top, #321078 0%, #08051F 70%)',
          }}
        >
          <div className="text-center p-6">
            <InfinityLogo className="w-24 h-12 mx-auto mb-3 drop-shadow-[0_0_18px_rgba(155,53,255,0.75)]" />
            <h1 className="text-4xl font-extrabold tracking-tight text-white">
              Math<span className="text-[#FFD95C]">Zen</span>
            </h1>
            <p className="mt-1.5 mb-6 text-sm text-[#D5C5F5]">
              Math ab hoga bilkul Easy!
            </p>
            <div className="w-40 h-1.5 mx-auto rounded-full bg-[#C084FC]/20 overflow-hidden">
              <span
                className="block h-full w-1/2 rounded-full animate-loading-slide"
                style={{
                  background: 'linear-gradient(90deg, #9B35FF, #FFD95C)',
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Ambient Glow Orbs */}
      <div
        className="fixed -top-16 -left-10 w-60 h-60 rounded-full blur-[80px] pointer-events-none z-0 bg-[#9B35FF]/25"
        aria-hidden="true"
      />
      <div
        className="fixed bottom-24 -right-14 w-56 h-56 rounded-full blur-[80px] pointer-events-none z-0 bg-[#321078]/45"
        aria-hidden="true"
      />

      {/* Persistent Top Header */}
      <header className="sticky top-0 z-40 bg-[#08051F]/85 backdrop-blur-md border-b border-[#9B35FF]/30">
        <div className="max-w-5xl mx-auto px-4 py-2 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => switchScreen('home')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <InfinityLogo className="w-10 h-6 drop-shadow-[0_0_10px_rgba(155,53,255,0.7)]" />
            <span className="font-display text-lg font-extrabold tracking-tight text-white">
              Math<span className="text-[#FFD95C]">Zen</span>
            </span>
          </button>

          {/* Zone 2: Desktop Single-Line Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-6"
          >
            {NAV_ITEMS.map(({ key, label }) => {
              const active = activeScreen === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => switchScreen(key)}
                  className={`text-sm font-semibold whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors cursor-pointer ${
                    active
                      ? 'text-[#FFD95C] border-[#FFD95C]'
                      : 'text-[#D5C5F5] border-transparent hover:text-white'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Voice Toggle & PWA Install */}
          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton />
            <button
              type="button"
              onClick={toggleVoice}
              aria-pressed={!isMuted}
              aria-label="Toggle Professor Voice"
              className={`inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-full border text-xs font-semibold whitespace-nowrap shrink-0 active:scale-95 transition cursor-pointer ${
                isMuted
                  ? 'bg-[#FF6B8B]/15 border-[#FF6B8B]/60 text-[#FFD2DC]'
                  : 'bg-[#321078]/75 border-[#C084FC]/45 text-white'
              }`}
            >
              {isMuted ? (
                <VolumeX className="w-3.5 h-3.5 text-[#FF6B8B]" aria-hidden="true" />
              ) : (
                <Volume2 className="w-3.5 h-3.5 text-[#4ADE80]" aria-hidden="true" />
              )}
              <span>{isMuted ? 'Voice Off' : 'Voice On'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-5xl mx-auto px-4 py-4 sm:py-6">
        {activeScreen === 'home' && (
          <HomeScreen
            isSpeaking={isSpeaking}
            onSpeak={handleSpeak}
            onStopSpeaking={handleStopSpeaking}
          />
        )}
        {activeScreen === 'sum' && <SumScreen onSpeak={handleSpeak} />}
        {activeScreen === 'shapes' && (
          <ShapesScreen
            onSpeak={handleSpeak}
            onStopSpeaking={handleStopSpeaking}
          />
        )}
        {activeScreen === 'formulas' && (
          <FormulasScreen
            onSpeak={handleSpeak}
            onStopSpeaking={handleStopSpeaking}
          />
        )}
        {activeScreen === 'about' && <AboutScreen />}
      </main>

      {/* Mobile Bottom Navigation (5 Destinations) */}
      <nav
        aria-label="Main Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 grid grid-cols-5 items-center px-1.5 bg-[#0D062C]/95 backdrop-blur-lg border-t border-[#9B35FF]/40 shadow-[0_-8px_26px_rgba(8,5,31,0.75)]"
      >
        {NAV_ITEMS.map(({ key, label, Icon }) => {
          const active = activeScreen === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => switchScreen(key)}
              className="flex flex-col items-center justify-center gap-0.5 min-h-[44px] py-1 px-1 rounded-xl active:scale-95 transition cursor-pointer"
            >
              <Icon
                className={`w-5 h-5 transition-transform ${
                  active
                    ? 'text-[#C084FC] -translate-y-0.5 scale-105 drop-shadow-[0_0_8px_rgba(155,53,255,0.8)]'
                    : 'text-[#D5C5F5]'
                }`}
                aria-hidden="true"
              />
              <span
                className={`text-[11px] font-semibold whitespace-nowrap ${
                  active ? 'text-[#FFD95C] font-bold' : 'text-[#D5C5F5]'
                }`}
              >
                {label}
              </span>
            </button>
          );
        })}
      </nav>

      <OfflineIndicator />
    </div>
  );
}
