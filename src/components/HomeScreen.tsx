import React, { useEffect, useRef, useState } from 'react';
import { Mic, Send, Volume2, AlertCircle } from 'lucide-react';
import { ProfessorAvatar } from './ProfessorAvatar';
import {
  generateLocalReply,
  isVoiceRecognitionSupported,
  listenOnceHindi,
} from '../utils/professorVoice';

interface ChatMessage {
  id: string;
  sender: 'user' | 'prof';
  text: string;
  isTyping?: boolean;
}

interface HomeScreenProps {
  isSpeaking: boolean;
  onSpeak: (text: string) => void;
  onStopSpeaking: () => void;
}

const QUICK_PROMPTS = [
  {
    label: 'Pythagoras Theorem?',
    query: 'Sir, Pythagoras theorem kya hota hai?',
  },
  {
    label: '(πr²) Circle Area?',
    query: 'Circle ka area aur circumference batao',
  },
  {
    label: 'Cube vs Cuboid?',
    query: 'Cube aur Cuboid mein kya difference hai?',
  },
  {
    label: '25 + 17 = ?',
    query: '25 + 17 kitna hota hai?',
  },
];

export const HomeScreen: React.FC<HomeScreenProps> = ({
  isSpeaking,
  onSpeak,
  onStopSpeaking,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'prof',
      text: 'Namaste! Main hoon aapka MathZen Professor. Math ab hoga bilkul Easy! Koi bhi Maths sawal poochho.',
    },
  ]);
  const [typedMap, setTypedMap] = useState<Record<string, string>>({
    welcome:
      'Namaste! Main hoon aapka MathZen Professor. Math ab hoga bilkul Easy! Koi bhi Maths sawal poochho.',
  });
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [voiceStatusNote, setVoiceStatusNote] = useState(
    'Professor se Hindi ya Hinglish mein Maths poochho!',
  );

  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const typingTimersRef = useRef<number[]>([]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typedMap, isThinking]);

  useEffect(() => {
    return () => {
      typingTimersRef.current.forEach((id) => window.clearInterval(id));
    };
  }, []);

  const pushProfessorMessage = (fullText: string, speakAloud: boolean) => {
    const id = `prof-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setMessages((prev) => [...prev, { id, sender: 'prof', text: fullText }]);
    setTypedMap((prev) => ({ ...prev, [id]: '' }));

    let idx = 0;
    const interval = window.setInterval(() => {
      idx += 2;
      setTypedMap((prev) => ({
        ...prev,
        [id]: fullText.slice(0, idx),
      }));
      if (idx >= fullText.length) {
        window.clearInterval(interval);
        setTypedMap((prev) => ({ ...prev, [id]: fullText }));
      }
    }, 20);
    typingTimersRef.current.push(interval);

    if (speakAloud) {
      onSpeak(fullText);
    }
  };

  const handleQuestion = async (rawQuestion: string, speakReply = true) => {
    const clean = rawQuestion.trim();
    if (!clean || isThinking) return;

    setApiError(null);
    const userId = `user-${Date.now()}`;
    setMessages((prev) => [
      ...prev,
      { id: userId, sender: 'user', text: clean },
    ]);

    const local = generateLocalReply(clean);
    if (local.matchedSpecific) {
      window.setTimeout(() => {
        pushProfessorMessage(local.reply, speakReply);
      }, 180);
      return;
    }

    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      window.setTimeout(() => {
        pushProfessorMessage(local.reply, speakReply);
      }, 180);
      return;
    }

    setIsThinking(true);
    try {
      const res = await fetch('/api/professor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: clean }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        answer?: string;
        error?: string;
      };

      if (!res.ok || !data.answer) {
        setApiError(
          data.error ||
            'Professor AI se connect nahi ho paaya. Aap arithmetic (jaise "25 + 17") ya topics poochh sakte hain.',
        );
        return;
      }

      pushProfessorMessage(data.answer, speakReply);
    } catch {
      setApiError(
        'Network error: Professor AI server unreachable hai. Offline mode mein arithmetic aur formulas poochhein.',
      );
    } finally {
      setIsThinking(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = input.trim();
    if (!val) return;
    setInput('');
    void handleQuestion(val, true);
  };

  const handleTapToTalk = () => {
    if (!isVoiceRecognitionSupported()) {
      setVoiceStatusNote(
        'Is browser mein mic voice recognition supported nahi hai — neeche apna sawal type karein ya quick chip tap karein.',
      );
      inputRef.current?.focus();
      return;
    }

    onStopSpeaking();
    listenOnceHindi({
      onStart: () => {
        setIsListening(true);
        setVoiceStatusNote('Boliye, main sun raha hoon...');
      },
      onResult: (transcript) => {
        setVoiceStatusNote('Sawal mil gaya! Jawab taiyaar hai.');
        void handleQuestion(transcript, true);
      },
      onError: (err) => {
        setVoiceStatusNote(
          err === 'not-allowed'
            ? 'Microphone permission deny hui hai. Kripya type karke poochhein.'
            : 'Voice clear nahi aayi, dobara Tap to Talk dabayein ya type karein.',
        );
      },
      onEnd: () => {
        setIsListening(false);
      },
    });
  };

  return (
    <section
      aria-label="Home — Virtual Maths Professor"
      className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch"
    >
      {/* Left Column: Professor Stage */}
      <div className="lg:col-span-5 glass-card rounded-[22px] p-5 text-center flex flex-col justify-between">
        <div>
          <p className="text-xs font-bold tracking-wide text-[#FFD95C] mb-1">
            Virtual Maths Professor
          </p>
          <ProfessorAvatar isSpeaking={isSpeaking} />
        </div>

        <div className="mt-2">
          <div className="relative w-44 h-20 mx-auto flex items-center justify-center">
            <span
              className="absolute top-1 left-6 w-1.5 h-1.5 rounded-full bg-[#FFD95C]"
              aria-hidden="true"
            />
            <span
              className="absolute top-3 right-4 w-1.5 h-1.5 rounded-full bg-[#C084FC]"
              aria-hidden="true"
            />
            <span
              className="absolute bottom-2 left-3 w-1.5 h-1.5 rounded-full bg-[#C084FC]"
              aria-hidden="true"
            />
            <span
              className="absolute bottom-1.5 right-6 w-1.5 h-1.5 rounded-full bg-[#FFD95C]"
              aria-hidden="true"
            />

            <button
              type="button"
              onClick={handleTapToTalk}
              className={`relative z-10 inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full border-2 text-white text-sm font-bold cursor-pointer transition-transform active:scale-95 ${
                isListening
                  ? 'border-[#FFD95C] animate-mic-ring'
                  : 'border-[#C084FC]'
              }`}
              style={{
                background: 'linear-gradient(135deg, #9B35FF, #6318D8)',
                boxShadow:
                  '0 0 22px rgba(155, 53, 255, 0.65), inset 0 1px 0 rgba(255,255,255,0.28)',
              }}
            >
              <Mic className="w-5 h-5" aria-hidden="true" />
              <span>{isListening ? 'Listening...' : 'Tap to Talk'}</span>
            </button>
          </div>
          <p className="text-xs text-[#D5C5F5] mt-2">{voiceStatusNote}</p>
        </div>
      </div>

      {/* Right Column: Quick Prompts + Chat Panel */}
      <div className="lg:col-span-7 flex flex-col gap-3">
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {QUICK_PROMPTS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => void handleQuestion(item.query, true)}
              className="shrink-0 min-h-[40px] px-3.5 py-2 rounded-full bg-[#321078]/70 border border-[#C084FC]/35 text-[#D5C5F5] text-xs font-semibold hover:border-[#FFD95C]/70 hover:text-[#FFD95C] active:scale-95 transition whitespace-nowrap"
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="glass-card rounded-[22px] p-4 flex-1 flex flex-col justify-between min-h-[300px]">
          <div
            className="flex-1 max-h-[320px] lg:max-h-[360px] overflow-y-auto flex flex-col gap-3 pr-1 pb-2"
            aria-live="polite"
          >
            {messages.map((msg) => {
              const displayText =
                msg.sender === 'prof'
                  ? (typedMap[msg.id] ?? msg.text)
                  : msg.text;
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col max-w-[88%] ${
                    msg.sender === 'user'
                      ? 'self-end items-end'
                      : 'self-start items-start'
                  }`}
                >
                  <span className="text-[11px] font-semibold text-[#C084FC] mb-1">
                    {msg.sender === 'user' ? 'You' : 'Professor'}
                  </span>
                  <div
                    className={`px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed break-words ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-br from-[#9B35FF] to-[#6F1CE0] text-white rounded-br-sm'
                        : 'bg-[#08051F]/75 border border-[#C084FC]/35 text-white rounded-bl-sm'
                    }`}
                  >
                    {displayText}
                  </div>
                  {msg.sender === 'prof' && (
                    <button
                      type="button"
                      onClick={() => onSpeak(msg.text)}
                      className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#FFD95C] hover:underline min-h-[32px] px-1"
                    >
                      <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Suno</span>
                    </button>
                  )}
                </div>
              );
            })}

            {isThinking && (
              <div className="self-start text-xs text-[#C084FC] font-medium px-2 py-1">
                Professor jawab likh rahe hain...
              </div>
            )}

            {apiError && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-[#FF6B8B] bg-[#FF6B8B]/15 px-3 py-2 text-xs text-[#FFD2DC]"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{apiError}</span>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex gap-2 mt-3 pt-3 border-t border-[#C084FC]/20"
            autoComplete="off"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Sir, Pythagoras theorem kya hota hai?"
              aria-label="Ask Maths Professor a question"
              className="flex-1 min-h-[44px] px-4 py-2.5 rounded-full border border-[#C084FC]/40 bg-[#08051F]/80 text-white text-sm placeholder:text-[#D5C5F5]/60 focus:outline-none focus:border-[#9B35FF]"
            />
            <button
              type="submit"
              disabled={isThinking}
              aria-label="Send question"
              className="w-11 h-11 rounded-full bg-gradient-to-br from-[#9B35FF] to-[#6A1BD9] text-white flex items-center justify-center shadow-[0_0_14px_rgba(155,53,255,0.5)] active:scale-95 transition disabled:opacity-60 shrink-0"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
