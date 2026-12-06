import React, { useEffect, useState } from 'react';

interface ProfessorAvatarProps {
  isSpeaking: boolean;
}

export const ProfessorAvatar: React.FC<ProfessorAvatarProps> = ({
  isSpeaking,
}) => {
  const [mouthOpen, setMouthOpen] = useState(true);

  useEffect(() => {
    if (!isSpeaking) return;
    const timer = window.setInterval(() => {
      setMouthOpen((prev) => !prev);
    }, 140);
    return () => window.clearInterval(timer);
  }, [isSpeaking]);

  return (
    <div className="relative w-44 h-48 mx-auto flex items-center justify-center">
      <div
        className="absolute w-36 h-36 rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(155, 53, 255, 0.45), transparent 72%)',
        }}
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 220 250"
        className={`relative z-10 w-full h-full drop-shadow-[0_8px_18px_rgba(0,0,0,0.45)] transition-transform duration-200 ${
          isSpeaking ? 'animate-prof-bounce' : ''
        }`}
        role="img"
        aria-label="MathZen Virtual Maths Professor"
      >
        <defs>
          <linearGradient id="profCoatGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#22232B" />
            <stop offset="100%" stopColor="#0D0D12" />
          </linearGradient>
          <linearGradient id="profSkinGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F6C8A4" />
            <stop offset="100%" stopColor="#E5AD84" />
          </linearGradient>
          <linearGradient id="profHairGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2D201B" />
            <stop offset="100%" stopColor="#17100D" />
          </linearGradient>
        </defs>

        {/* Subtle Floating Math Symbols */}
        <text x="18" y="55" fill="#C084FC" opacity="0.55" fontSize="18" fontWeight="700">
          π
        </text>
        <text x="186" y="65" fill="#FFD95C" opacity="0.65" fontSize="18" fontWeight="700">
          √
        </text>
        <text x="24" y="138" fill="#9B35FF" opacity="0.55" fontSize="16" fontWeight="700">
          ∑
        </text>
        <text x="184" y="142" fill="#C084FC" opacity="0.55" fontSize="16" fontWeight="700">
          x²
        </text>

        {/* Black Pants */}
        <path
          d="M74 205 L146 205 L150 248 L114 248 L110 218 L106 248 L70 248 Z"
          fill="#0B0B10"
        />
        <path d="M110 215 L110 248" stroke="#1E1E28" strokeWidth="2" />

        {/* Black Coat & Shoulders */}
        <path
          d="M50 210 C50 156, 72 142, 110 142 C148 142, 170 156, 170 210 Z"
          fill="url(#profCoatGrad)"
        />
        <path
          d="M88 143 L110 198 L93 172 L80 156 Z"
          fill="#171820"
          stroke="#353646"
          strokeWidth="1"
        />
        <path
          d="M132 143 L110 198 L127 172 L140 156 Z"
          fill="#171820"
          stroke="#353646"
          strokeWidth="1"
        />

        {/* White Shirt V-Neck & Collar */}
        <polygon points="90,142 130,142 110,198" fill="#FFFFFF" />
        <polygon
          points="90,141 110,154 96,158"
          fill="#F1F5F9"
          stroke="#CBD5E1"
          strokeWidth="0.8"
        />
        <polygon
          points="130,141 110,154 124,158"
          fill="#F1F5F9"
          stroke="#CBD5E1"
          strokeWidth="0.8"
        />

        {/* Black Tie */}
        <polygon points="105,150 115,150 113,159 107,159" fill="#111116" />
        <polygon
          points="107,159 113,159 116,190 110,199 104,190"
          fill="#181820"
        />

        {/* Coat Button & Pocket Square */}
        <circle cx="110" cy="204" r="2.2" fill="#3B3D4D" />
        <rect
          x="132"
          y="170"
          width="16"
          height="3.5"
          rx="1.5"
          fill="#C084FC"
          opacity="0.85"
        />

        {/* Neck */}
        <rect
          x="98"
          y="118"
          width="24"
          height="28"
          rx="10"
          fill="url(#profSkinGrad)"
        />
        <path
          d="M98 124 Q110 132 122 124"
          fill="#D5976E"
          opacity="0.45"
        />

        {/* Ears */}
        <ellipse cx="69" cy="88" rx="6.5" ry="11" fill="#E8B28B" />
        <ellipse cx="151" cy="88" rx="6.5" ry="11" fill="#E8B28B" />

        {/* Clean-Shaven Young Face */}
        <path
          d="M72 72 C72 44, 148 44, 148 72 L147 94 C146 118, 128 130, 110 130 C92 130, 74 118, 73 94 Z"
          fill="url(#profSkinGrad)"
        />

        {/* Curly Hair */}
        <g fill="url(#profHairGrad)">
          <circle cx="75" cy="58" r="14" />
          <circle cx="88" cy="42" r="16" />
          <circle cx="110" cy="36" r="18" />
          <circle cx="132" cy="43" r="16" />
          <circle cx="145" cy="58" r="14" />
          <circle cx="71" cy="72" r="9" />
          <circle cx="149" cy="72" r="9" />
          <circle cx="98" cy="48" r="12" />
          <circle cx="122" cy="48" r="12" />
          <path d="M76 58 Q110 44 144 58 Q126 64 110 56 Q94 64 76 58 Z" />
        </g>

        {/* Eyebrows */}
        <path
          d="M84 74 Q94 69 102 74"
          fill="none"
          stroke="#2D201B"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M118 74 Q126 69 136 74"
          fill="none"
          stroke="#2D201B"
          strokeWidth="2.6"
          strokeLinecap="round"
        />

        {/* Eyes */}
        <g>
          <ellipse cx="94" cy="85" rx="5" ry="5.5" fill="#FFFFFF" />
          <circle cx="94.5" cy="85" r="3" fill="#1F1614" />
          <circle cx="95.8" cy="83.6" r="1" fill="#FFFFFF" />

          <ellipse cx="126" cy="85" rx="5" ry="5.5" fill="#FFFFFF" />
          <circle cx="126.5" cy="85" r="3" fill="#1F1614" />
          <circle cx="127.8" cy="83.6" r="1" fill="#FFFFFF" />
        </g>

        {/* Stylish Glasses */}
        <g
          stroke="#111118"
          strokeWidth="2.6"
          fill="rgba(192,132,252,0.12)"
        >
          <rect x="80" y="76" width="26" height="18" rx="5" />
          <rect x="114" y="76" width="26" height="18" rx="5" />
          <line x1="106" y1="84" x2="114" y2="84" strokeWidth="2.4" />
          <line x1="72" y1="83" x2="80" y2="83" strokeWidth="2.2" />
          <line x1="140" y1="83" x2="148" y2="83" strokeWidth="2.2" />
        </g>

        {/* Nose */}
        <path
          d="M110 86 L108 100 Q110 103 114 100"
          fill="none"
          stroke="#CC8F68"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Friendly Smile / Talking Mouth */}
        {isSpeaking ? (
          <ellipse
            cx="110"
            cy="113"
            rx="8"
            ry={mouthOpen ? 5 : 2.2}
            fill="#632626"
          />
        ) : (
          <path
            d="M98 111 Q110 119 122 111"
            fill="none"
            stroke="#7A3E32"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        )}
      </svg>
    </div>
  );
};
