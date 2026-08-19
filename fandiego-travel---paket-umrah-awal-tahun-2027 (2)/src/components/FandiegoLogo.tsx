import React from 'react';

interface FandiegoLogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'color';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
}

export const FandiegoLogo: React.FC<FandiegoLogoProps> = ({
  className = '',
  variant = 'color',
  size = 'md',
  showText = true,
}) => {
  const isDark = variant === 'dark';

  // Sizing styles
  const sizeMap = {
    sm: { boxWidth: 'w-32', titleSize: 'text-[11px]', subSize: 'text-[7px]' },
    md: { boxWidth: 'w-48 sm:w-56', titleSize: 'text-sm sm:text-base', subSize: 'text-[9px] sm:text-[10px]' },
    lg: { boxWidth: 'w-64 sm:w-72', titleSize: 'text-lg sm:text-xl', subSize: 'text-xs' },
    xl: { boxWidth: 'w-80 sm:w-96', titleSize: 'text-2xl sm:text-3xl', subSize: 'text-sm' },
  };

  const currentSize = sizeMap[size];

  return (
    <div
      className={`inline-flex flex-col items-center select-none text-center ${className}`}
      id="fandiego-official-logo"
    >
      {/* Kufic Geometric Arabic Emblem Box */}
      <div className={`relative ${currentSize.boxWidth} transition-transform duration-200 hover:scale-[1.02]`}>
        <svg
          viewBox="0 0 420 180"
          className="w-full h-auto drop-shadow-xs"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Background Yellow Canvas */}
          <rect width="420" height="180" rx="4" fill="#FFDC00" />

          {/* Outer Black Border Frame */}
          <rect
            x="7"
            y="7"
            width="406"
            height="166"
            rx="2"
            fill="none"
            stroke="#000000"
            strokeWidth="14"
          />

          {/* === KUFIC ARABIC GLYPHS IN SOLID BLACK (EXACT REPLICA OF LOGO) === */}
          
          {/* 1. TOP OUTER BORDER EXTENSION & HORIZONTAL BEAMS */}
          {/* Top border interior line */}
          <rect x="7" y="7" width="406" height="14" fill="#000000" />
          
          {/* Left Vertical Wall */}
          <rect x="7" y="7" width="14" height="166" fill="#000000" />
          
          {/* Right Vertical Wall */}
          <rect x="399" y="7" width="14" height="166" fill="#000000" />
          
          {/* Bottom Baseline Wall */}
          <rect x="7" y="159" width="406" height="14" fill="#000000" />

          {/* --- SECTION 1: FAR LEFT GLYPH (Waw / Loop with Dot) --- */}
          {/* Outer loop of the left character */}
          <rect x="42" y="32" width="14" height="85" fill="#000000" />
          <rect x="42" y="32" width="70" height="14" fill="#000000" />
          <rect x="98" y="32" width="14" height="85" fill="#000000" />
          <rect x="42" y="103" width="70" height="14" fill="#000000" />
          {/* Center black square dot in the top-left loop */}
          <rect x="63" y="60" width="14" height="14" fill="#000000" />
          {/* Bottom connection for left glyph */}
          <rect x="42" y="138" width="70" height="14" fill="#000000" />
          <rect x="42" y="117" width="14" height="35" fill="#000000" />

          {/* --- SECTION 2: MIDDLE-LEFT GLYPHS (Alif, Ya, Dal) --- */}
          {/* Horizontal crossbar connecting middle left */}
          <rect x="112" y="68" width="60" height="14" fill="#000000" />
          
          {/* Vertical tooth/stem at x=135 */}
          <rect x="135" y="21" width="14" height="110" fill="#000000" />
          
          {/* Vertical tooth/stem at x=165 */}
          <rect x="165" y="21" width="14" height="60" fill="#000000" />
          
          {/* Bottom double pillars for Ya dots/stems */}
          <rect x="135" y="131" width="14" height="28" fill="#000000" />
          <rect x="165" y="131" width="14" height="28" fill="#000000" />
          <rect x="112" y="131" width="67" height="14" fill="#000000" />

          {/* --- SECTION 3: CENTER & MIDDLE-RIGHT GLYPHS (Jim / Seen / Noon) --- */}
          {/* Top connecting horizontal bar */}
          <rect x="195" y="21" width="138" height="14" fill="#000000" />
          
          {/* Vertical stems descending from the top bar */}
          <rect x="195" y="21" width="14" height="96" fill="#000000" />
          <rect x="238" y="21" width="14" height="60" fill="#000000" />
          <rect x="281" y="21" width="14" height="96" fill="#000000" />
          <rect x="319" y="21" width="14" height="96" fill="#000000" />
          
          {/* Horizontal mid-connectors */}
          <rect x="195" y="103" width="138" height="14" fill="#000000" />
          <rect x="238" y="67" width="57" height="14" fill="#000000" />

          {/* Bottom baseline bar for center letters */}
          <rect x="195" y="138" width="138" height="14" fill="#000000" />
          <rect x="210" y="117" width="14" height="35" fill="#000000" />
          <rect x="305" y="117" width="14" height="35" fill="#000000" />

          {/* --- SECTION 4: FAR RIGHT GLYPH (Fa with right dot) --- */}
          {/* Right stem and loop */}
          <rect x="357" y="21" width="14" height="110" fill="#000000" />
          <rect x="357" y="21" width="42" height="14" fill="#000000" />
          <rect x="357" y="117" width="42" height="14" fill="#000000" />
          
          {/* Right vertical separator */}
          <rect x="345" y="55" width="14" height="62" fill="#000000" />
          
          {/* Single Black Dot on the far right loop (Dot of Fa / Nun) */}
          <rect x="365" y="62" width="14" height="14" fill="#000000" />
          
          {/* Right Bottom Baseline Connection */}
          <rect x="357" y="145" width="42" height="14" fill="#000000" />
        </svg>
      </div>

      {/* Typography Under Emblem */}
      {showText && (
        <div className="flex flex-col items-center mt-2">
          {/* Line 1: FANDIEGO TOURS & TRAVEL */}
          <span
            className={`font-black uppercase tracking-tight leading-none ${currentSize.titleSize} ${
              isDark ? 'text-white' : 'text-gray-950'
            }`}
            style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", letterSpacing: '-0.02em' }}
          >
            FANDIEGO TOURS &amp; TRAVEL
          </span>

          {/* Line 2: UMROH & HAJJ SERVICES */}
          <span
            className={`font-semibold uppercase ${currentSize.subSize} mt-1 ${
              isDark ? 'text-amber-400' : 'text-gray-600'
            }`}
            style={{ letterSpacing: '0.18em' }}
          >
            UMROH &amp; HAJJ SERVICES
          </span>
        </div>
      )}
    </div>
  );
};
