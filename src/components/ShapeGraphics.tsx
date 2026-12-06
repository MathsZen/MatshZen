import React from 'react';

export const ShapePreviewThumb: React.FC<{ id: string }> = ({ id }) => {
  const stroke = '#C084FC';
  const gold = '#FFD95C';
  const fill = 'rgba(155, 53, 255, 0.25)';

  const renderShape = () => {
    switch (id) {
      case 'circle':
        return <circle cx="40" cy="40" r="26" fill={fill} stroke={stroke} strokeWidth="3" />;
      case 'oval':
        return <ellipse cx="40" cy="40" rx="30" ry="20" fill={fill} stroke={stroke} strokeWidth="3" />;
      case 'square':
        return <rect x="15" y="15" width="50" height="50" rx="3" fill={fill} stroke={stroke} strokeWidth="3" />;
      case 'rectangle':
        return <rect x="10" y="21" width="60" height="38" rx="3" fill={fill} stroke={stroke} strokeWidth="3" />;
      case 'triangle':
        return <polygon points="40,12 68,64 12,64" fill={fill} stroke={stroke} strokeWidth="3" />;
      case 'pentagon':
        return <polygon points="40,11 67,31 57,63 23,63 13,31" fill={fill} stroke={stroke} strokeWidth="3" />;
      case 'hexagon':
        return <polygon points="56,14 70,40 56,66 24,66 10,40 24,14" fill={fill} stroke={stroke} strokeWidth="3" />;
      case 'heptagon':
        return <polygon points="40,11 63,22 69,47 53,67 27,67 11,47 17,22" fill={fill} stroke={stroke} strokeWidth="3" />;
      case 'octagon':
        return <polygon points="29,12 51,12 68,29 68,51 51,68 29,68 12,51 12,29" fill={fill} stroke={stroke} strokeWidth="3" />;
      case 'rhombus':
        return <polygon points="40,14 68,40 40,66 12,40" fill={fill} stroke={stroke} strokeWidth="3" />;
      case 'parallelogram':
        return <polygon points="22,22 68,22 58,58 12,58" fill={fill} stroke={stroke} strokeWidth="3" />;
      case 'trapezium':
        return <polygon points="24,22 56,22 68,58 12,58" fill={fill} stroke={stroke} strokeWidth="3" />;
      case 'kite':
        return <polygon points="40,10 62,32 40,70 18,32" fill={fill} stroke={stroke} strokeWidth="3" />;
      case 'diamond':
        return <polygon points="40,10 64,40 40,70 16,40" fill={fill} stroke={gold} strokeWidth="3" />;
      case 'star':
        return (
          <polygon
            points="40,10 48,30 69,30 52,43 58,64 40,51 22,64 28,43 11,30 32,30"
            fill={fill}
            stroke={gold}
            strokeWidth="2.6"
          />
        );
      case 'cube':
        return (
          <>
            <polygon points="40,12 64,25 64,54 40,67 16,54 16,25" fill={fill} stroke={stroke} strokeWidth="2.6" />
            <polyline points="16,25 40,38 64,25" fill="none" stroke={gold} strokeWidth="2.2" />
            <line x1="40" y1="38" x2="40" y2="67" stroke={gold} strokeWidth="2.2" />
          </>
        );
      case 'cuboid':
        return (
          <>
            <polygon points="36,15 68,24 68,52 36,64 12,53 12,26" fill={fill} stroke={stroke} strokeWidth="2.6" />
            <polyline points="12,26 36,36 68,24" fill="none" stroke={gold} strokeWidth="2.2" />
            <line x1="36" y1="36" x2="36" y2="64" stroke={gold} strokeWidth="2.2" />
          </>
        );
      case 'sphere':
        return (
          <>
            <circle cx="40" cy="40" r="26" fill={fill} stroke={stroke} strokeWidth="2.8" />
            <ellipse cx="40" cy="40" rx="26" ry="9" fill="none" stroke={gold} strokeWidth="1.8" strokeDasharray="4 3" />
          </>
        );
      case 'cylinder':
        return (
          <>
            <ellipse cx="40" cy="21" rx="22" ry="8" fill={fill} stroke={gold} strokeWidth="2.4" />
            <path d="M18 21 V57 A22 8 0 0 0 62 57 V21" fill={fill} stroke={stroke} strokeWidth="2.6" />
          </>
        );
      case 'cone':
        return (
          <>
            <ellipse cx="40" cy="59" rx="23" ry="8" fill={fill} stroke={gold} strokeWidth="2.2" />
            <path d="M17 59 L40 12 L63 59" fill={fill} stroke={stroke} strokeWidth="2.6" />
          </>
        );
      case 'square-pyramid':
        return (
          <>
            <polygon points="40,12 66,55 40,67 14,55" fill={fill} stroke={stroke} strokeWidth="2.5" />
            <line x1="40" y1="12" x2="40" y2="67" stroke={gold} strokeWidth="2" />
          </>
        );
      case 'triangular-pyramid':
        return (
          <>
            <polygon points="40,12 65,58 15,58" fill={fill} stroke={stroke} strokeWidth="2.6" />
            <line x1="40" y1="12" x2="44" y2="65" stroke={gold} strokeWidth="2" />
            <polyline points="15,58 44,65 65,58" fill="none" stroke={stroke} strokeWidth="2.2" />
          </>
        );
      case 'triangular-prism':
        return (
          <>
            <polygon points="24,18 42,52 12,52" fill={fill} stroke={gold} strokeWidth="2.2" />
            <polygon points="24,18 56,18 70,52 42,52" fill={fill} stroke={stroke} strokeWidth="2.4" />
          </>
        );
      case 'hexagonal-prism':
        return (
          <>
            <polygon points="24,14 56,14 66,24 56,34 24,34 14,24" fill={fill} stroke={gold} strokeWidth="2.2" />
            <path d="M14,24 V54 L24,64 H56 L66,54 V24" fill={fill} stroke={stroke} strokeWidth="2.4" />
            <line x1="24" y1="34" x2="24" y2="64" stroke={stroke} strokeWidth="1.8" />
            <line x1="56" y1="34" x2="56" y2="64" stroke={stroke} strokeWidth="1.8" />
          </>
        );
      case 'hemisphere':
        return (
          <>
            <path d="M14 44 A26 26 0 0 1 66 44 Z" fill={fill} stroke={stroke} strokeWidth="2.6" />
            <ellipse cx="40" cy="44" rx="26" ry="8" fill="rgba(255,217,92,0.18)" stroke={gold} strokeWidth="2.2" />
          </>
        );
      case 'torus':
        return (
          <>
            <ellipse cx="40" cy="40" rx="28" ry="18" fill={fill} stroke={stroke} strokeWidth="2.8" />
            <ellipse cx="40" cy="40" rx="11" ry="6" fill="#08051F" stroke={gold} strokeWidth="2.2" />
          </>
        );
      default:
        return <rect x="16" y="16" width="48" height="48" fill={fill} stroke={stroke} strokeWidth="3" />;
    }
  };

  return (
    <svg viewBox="0 0 80 80" className="w-[74px] h-[74px]" aria-hidden="true">
      {renderShape()}
    </svg>
  );
};

export const FormulaDiagramSvg: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'alg-1':
      return (
        <svg viewBox="0 0 180 90" width="170" height="85" aria-hidden="true">
          <rect x="35" y="10" width="44" height="44" fill="rgba(155,53,255,0.35)" stroke="#C084FC" strokeWidth="2" />
          <rect x="79" y="10" width="28" height="44" fill="rgba(255,217,92,0.22)" stroke="#FFD95C" strokeWidth="2" />
          <rect x="35" y="54" width="44" height="28" fill="rgba(255,217,92,0.22)" stroke="#FFD95C" strokeWidth="2" />
          <rect x="79" y="54" width="28" height="28" fill="rgba(192,132,252,0.35)" stroke="#C084FC" strokeWidth="2" />
          <text x="57" y="36" fill="#fff" fontSize="12" textAnchor="middle">a²</text>
          <text x="93" y="36" fill="#FFD95C" fontSize="11" textAnchor="middle">ab</text>
          <text x="57" y="72" fill="#FFD95C" fontSize="11" textAnchor="middle">ab</text>
          <text x="93" y="72" fill="#fff" fontSize="12" textAnchor="middle">b²</text>
        </svg>
      );
    case 'alg-2':
      return (
        <svg viewBox="0 0 180 80" width="170" height="75" aria-hidden="true">
          <text x="90" y="34" fill="#FFD95C" fontSize="15" fontWeight="700" textAnchor="middle">(a − b) × (a − b)</text>
          <text x="90" y="60" fill="#D5C5F5" fontSize="13" textAnchor="middle">= a² − 2ab + b²</text>
        </svg>
      );
    case 'alg-3':
      return (
        <svg viewBox="0 0 180 80" width="170" height="75" aria-hidden="true">
          <rect x="30" y="15" width="52" height="52" fill="rgba(155,53,255,0.35)" stroke="#C084FC" strokeWidth="2" />
          <rect x="58" y="43" width="24" height="24" fill="#08051F" stroke="#FFD95C" strokeWidth="2" />
          <text x="125" y="45" fill="#FFD95C" fontSize="13" fontWeight="700" textAnchor="middle">(a−b)(a+b)</text>
        </svg>
      );
    case 'alg-4':
      return (
        <svg viewBox="0 0 180 80" width="170" height="75" aria-hidden="true">
          <path d="M35 15 Q90 85 145 15" fill="none" stroke="#C084FC" strokeWidth="3" />
          <line x1="20" y1="52" x2="160" y2="52" stroke="#FFD95C" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="60" cy="52" r="4" fill="#FFD95C" />
          <circle cx="120" cy="52" r="4" fill="#FFD95C" />
        </svg>
      );
    case 'geo-1':
      return (
        <svg viewBox="0 0 180 90" width="170" height="85" aria-hidden="true">
          <polygon points="45,75 45,18 135,75" fill="rgba(155,53,255,0.3)" stroke="#C084FC" strokeWidth="2.5" />
          <rect x="45" y="65" width="10" height="10" fill="none" stroke="#FFD95C" strokeWidth="1.5" />
          <text x="33" y="50" fill="#fff" fontSize="12">a</text>
          <text x="90" y="87" fill="#fff" fontSize="12">b</text>
          <text x="96" y="42" fill="#FFD95C" fontSize="13" fontWeight="700">c</text>
        </svg>
      );
    case 'geo-2':
      return (
        <svg viewBox="0 0 180 90" width="170" height="85" aria-hidden="true">
          <polygon points="35,75 90,15 145,75" fill="rgba(155,53,255,0.3)" stroke="#C084FC" strokeWidth="2.5" />
          <line x1="90" y1="15" x2="90" y2="75" stroke="#FFD95C" strokeWidth="2" strokeDasharray="4 3" />
          <text x="95" y="50" fill="#FFD95C" fontSize="12">h</text>
          <text x="90" y="87" fill="#fff" fontSize="12" textAnchor="middle">base</text>
        </svg>
      );
    case 'geo-3':
      return (
        <svg viewBox="0 0 180 90" width="170" height="85" aria-hidden="true">
          <circle cx="90" cy="45" r="32" fill="rgba(155,53,255,0.3)" stroke="#C084FC" strokeWidth="2.5" />
          <line x1="90" y1="45" x2="122" y2="45" stroke="#FFD95C" strokeWidth="2.2" />
          <circle cx="90" cy="45" r="3" fill="#FFD95C" />
          <text x="105" y="40" fill="#FFD95C" fontSize="12">r</text>
        </svg>
      );
    case 'geo-4':
      return (
        <svg viewBox="0 0 180 90" width="170" height="85" aria-hidden="true">
          <circle cx="90" cy="45" r="30" fill="none" stroke="#FFD95C" strokeWidth="3" strokeDasharray="8 3" />
          <text x="90" y="49" fill="#D5C5F5" fontSize="12" textAnchor="middle">2πr</text>
        </svg>
      );
    case 'men-1':
      return (
        <svg viewBox="0 0 180 90" width="170" height="85" aria-hidden="true">
          <rect x="60" y="15" width="60" height="60" fill="rgba(155,53,255,0.3)" stroke="#C084FC" strokeWidth="2.5" />
          <text x="90" y="86" fill="#FFD95C" fontSize="12" textAnchor="middle">side (a)</text>
        </svg>
      );
    case 'men-2':
      return (
        <svg viewBox="0 0 180 90" width="170" height="85" aria-hidden="true">
          <rect x="40" y="20" width="100" height="48" fill="rgba(155,53,255,0.3)" stroke="#C084FC" strokeWidth="2.5" />
          <text x="90" y="82" fill="#FFD95C" fontSize="12" textAnchor="middle">l</text>
          <text x="148" y="48" fill="#FFD95C" fontSize="12">b</text>
        </svg>
      );
    case 'ap-1':
      return (
        <svg viewBox="0 0 180 90" width="170" height="85" aria-hidden="true">
          <rect x="42" y="22" width="96" height="46" fill="none" stroke="#FFD95C" strokeWidth="3" />
          <text x="90" y="49" fill="#D5C5F5" fontSize="12" textAnchor="middle">2(l + b)</text>
        </svg>
      );
    case 'ap-2':
      return (
        <svg viewBox="0 0 180 90" width="170" height="85" aria-hidden="true">
          <polygon points="58,20 122,20 145,70 35,70" fill="rgba(155,53,255,0.3)" stroke="#C084FC" strokeWidth="2.5" />
          <line x1="58" y1="20" x2="58" y2="70" stroke="#FFD95C" strokeWidth="2" strokeDasharray="3 3" />
          <text x="90" y="15" fill="#fff" fontSize="11" textAnchor="middle">a</text>
          <text x="90" y="84" fill="#fff" fontSize="11" textAnchor="middle">b</text>
        </svg>
      );
    case 'vol-1':
      return (
        <svg viewBox="0 0 180 90" width="170" height="85" aria-hidden="true">
          <polygon points="90,12 124,28 124,62 90,78 56,62 56,28" fill="rgba(155,53,255,0.3)" stroke="#C084FC" strokeWidth="2.2" />
          <polyline points="56,28 90,44 124,28" fill="none" stroke="#FFD95C" strokeWidth="2" />
          <line x1="90" y1="44" x2="90" y2="78" stroke="#FFD95C" strokeWidth="2" />
        </svg>
      );
    case 'vol-2':
      return (
        <svg viewBox="0 0 180 90" width="170" height="85" aria-hidden="true">
          <polygon points="78,14 134,26 134,60 78,74 44,60 44,28" fill="rgba(155,53,255,0.3)" stroke="#C084FC" strokeWidth="2.2" />
          <polyline points="44,28 78,40 134,26" fill="none" stroke="#FFD95C" strokeWidth="2" />
          <line x1="78" y1="40" x2="78" y2="74" stroke="#FFD95C" strokeWidth="2" />
        </svg>
      );
    case 'vol-3':
      return (
        <svg viewBox="0 0 180 90" width="170" height="85" aria-hidden="true">
          <ellipse cx="90" cy="22" rx="28" ry="9" fill="rgba(255,217,92,0.2)" stroke="#FFD95C" strokeWidth="2" />
          <path d="M62 22 V66 A28 9 0 0 0 118 66 V22" fill="rgba(155,53,255,0.28)" stroke="#C084FC" strokeWidth="2.2" />
        </svg>
      );
    case 'vol-4':
      return (
        <svg viewBox="0 0 180 90" width="170" height="85" aria-hidden="true">
          <circle cx="90" cy="45" r="30" fill="rgba(155,53,255,0.3)" stroke="#C084FC" strokeWidth="2.5" />
          <ellipse cx="90" cy="45" rx="30" ry="10" fill="none" stroke="#FFD95C" strokeWidth="1.8" strokeDasharray="4 3" />
        </svg>
      );
    case 'trig-1':
      return (
        <svg viewBox="0 0 180 90" width="170" height="85" aria-hidden="true">
          <polygon points="48,74 48,18 134,74" fill="rgba(155,53,255,0.3)" stroke="#C084FC" strokeWidth="2.4" />
          <text x="36" y="48" fill="#fff" fontSize="11">P</text>
          <text x="90" y="86" fill="#fff" fontSize="11">B</text>
          <text x="98" y="42" fill="#FFD95C" fontSize="11">H</text>
        </svg>
      );
    case 'trig-2':
      return (
        <svg viewBox="0 0 180 80" width="170" height="75" aria-hidden="true">
          <text x="90" y="45" fill="#FFD95C" fontSize="16" fontWeight="700" textAnchor="middle">sin²θ + cos²θ = 1</text>
        </svg>
      );
    case 'pct-1':
      return (
        <svg viewBox="0 0 180 80" width="170" height="75" aria-hidden="true">
          <rect x="30" y="28" width="120" height="22" rx="11" fill="rgba(8,5,31,0.8)" stroke="#C084FC" strokeWidth="2" />
          <rect x="32" y="30" width="90" height="18" rx="9" fill="#9B35FF" />
          <text x="90" y="43" fill="#FFD95C" fontSize="12" fontWeight="700" textAnchor="middle">75%</text>
        </svg>
      );
    case 'pct-2':
      return (
        <svg viewBox="0 0 180 80" width="170" height="75" aria-hidden="true">
          <text x="90" y="45" fill="#FFD95C" fontSize="15" fontWeight="700" textAnchor="middle">(X ÷ 100) × Y</text>
        </svg>
      );
    case 'pl-1':
      return (
        <svg viewBox="0 0 180 80" width="170" height="75" aria-hidden="true">
          <polyline points="30,60 70,45 105,52 150,18" fill="none" stroke="#4ADE80" strokeWidth="3" />
          <circle cx="150" cy="18" r="4" fill="#FFD95C" />
        </svg>
      );
    case 'pl-2':
      return (
        <svg viewBox="0 0 180 80" width="170" height="75" aria-hidden="true">
          <polyline points="30,22 75,38 110,32 150,62" fill="none" stroke="#FF6B8B" strokeWidth="3" />
          <circle cx="150" cy="62" r="4" fill="#FFD95C" />
        </svg>
      );
    case 'std-1':
      return (
        <svg viewBox="0 0 180 85" width="170" height="80" aria-hidden="true">
          <polygon points="90,12 140,72 40,72" fill="rgba(155,53,255,0.28)" stroke="#C084FC" strokeWidth="2" />
          <line x1="65" y1="42" x2="115" y2="42" stroke="#FFD95C" strokeWidth="1.5" />
          <text x="90" y="34" fill="#FFD95C" fontSize="12" textAnchor="middle">D</text>
          <text x="72" y="62" fill="#fff" fontSize="12" textAnchor="middle">S</text>
          <text x="108" y="62" fill="#fff" fontSize="12" textAnchor="middle">T</text>
        </svg>
      );
    case 'stat-1':
      return (
        <svg viewBox="0 0 180 80" width="170" height="75" aria-hidden="true">
          <rect x="38" y="42" width="18" height="26" fill="#C084FC" />
          <rect x="68" y="24" width="18" height="44" fill="#9B35FF" />
          <rect x="98" y="34" width="18" height="34" fill="#C084FC" />
          <rect x="128" y="16" width="18" height="52" fill="#FFD95C" />
        </svg>
      );
    case 'prob-1':
      return (
        <svg viewBox="0 0 180 80" width="170" height="75" aria-hidden="true">
          <rect x="65" y="15" width="50" height="50" rx="10" fill="rgba(155,53,255,0.35)" stroke="#FFD95C" strokeWidth="2.2" />
          <circle cx="78" cy="28" r="3.5" fill="#fff" />
          <circle cx="102" cy="28" r="3.5" fill="#fff" />
          <circle cx="78" cy="52" r="3.5" fill="#fff" />
          <circle cx="102" cy="52" r="3.5" fill="#fff" />
        </svg>
      );
    case 'num-1':
    default:
      return (
        <svg viewBox="0 0 180 80" width="170" height="75" aria-hidden="true">
          <text x="90" y="44" fill="#FFD95C" fontSize="14" fontWeight="700" textAnchor="middle">HCF × LCM = a × b</text>
        </svg>
      );
  }
};
