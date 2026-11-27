import React from 'react';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'hero';
  showTagline?: boolean;
  theme?: 'dark' | 'light';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  size = 'md',
  showTagline = false,
  theme = 'dark',
}) => {
  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    hero: 'w-16 h-16 sm:w-20 sm:h-20',
  };

  const titleSizes = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-xl',
    hero: 'text-2xl sm:text-3xl',
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* 3D Geometric Ribbon / Arrow Symbol */}
      <div className={`relative shrink-0 ${iconSizes[size]}`}>
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-md"
        >
          {/* Subtle Circuit Tech Background Nodes */}
          <g opacity="0.35">
            <line x1="12" y1="50" x2="36" y2="50" stroke="#00F2FE" strokeWidth="1" strokeDasharray="2 2" />
            <line x1="26" y1="20" x2="26" y2="60" stroke="#00F2FE" strokeWidth="1" />
            <circle cx="26" cy="20" r="2.5" fill="#00F2FE" />
            <circle cx="12" cy="50" r="2" fill="#00F2FE" />
            <circle cx="85" cy="75" r="2" fill="#10E599" />
            <line x1="70" y1="75" x2="85" y2="75" stroke="#10E599" strokeWidth="1" strokeDasharray="2 2" />
          </g>

          {/* Cyan Lower Arrow Ribbon Structure */}
          <path
            d="M20 62L44 26C45 24.5 47 24.5 48 26L58 41L46 59L34 59L44 44L30 65C28.5 67 25 66 24 64L20 62Z"
            fill="url(#cyanRibbonGrad)"
          />
          <path
            d="M30 65L48 38L54 47L40 68L26 68L30 65Z"
            fill="#0072FF"
            opacity="0.6"
          />

          {/* Green / Lime Ascending Chevron Arrow Structure */}
          <path
            d="M44 68L68 34C69 32.5 71 32.5 72 34L86 54L76 54L68 43L50 68H44Z"
            fill="url(#limeRibbonGrad)"
          />

          {/* Top Sharp Arrow Head */}
          <path
            d="M60 22L84 22L84 46L76 38L66 48L58 40L68 30L60 22Z"
            fill="url(#arrowHeadGrad)"
            filter="drop-shadow(0 2px 4px rgba(0,0,0,0.3))"
          />

          {/* Central Bright Energy Accent */}
          <path
            d="M48 40L62 26L66 30L52 44L48 40Z"
            fill="#A7F3D0"
            opacity="0.8"
          />

          {/* Gradients */}
          <defs>
            <linearGradient id="cyanRibbonGrad" x1="20" y1="26" x2="58" y2="68" gradientUnits="userSpaceOnUse">
              <stop stopColor="#00F2FE" />
              <stop offset="0.5" stopColor="#00C2FF" />
              <stop offset="1" stopColor="#0066EE" />
            </linearGradient>
            <linearGradient id="limeRibbonGrad" x1="44" y1="34" x2="86" y2="68" gradientUnits="userSpaceOnUse">
              <stop stopColor="#6EE7B7" />
              <stop offset="0.4" stopColor="#10E599" />
              <stop offset="1" stopColor="#059669" />
            </linearGradient>
            <linearGradient id="arrowHeadGrad" x1="60" y1="22" x2="84" y2="46" gradientUnits="userSpaceOnUse">
              <stop stopColor="#34D399" />
              <stop offset="1" stopColor="#10B981" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Typography */}
      <div className="flex flex-col justify-center select-none">
        <div className={`font-black tracking-tight leading-none ${titleSizes[size]}`}>
          <span className={theme === 'dark' ? 'text-white' : 'text-slate-900'}>
            BOOSTING
          </span>{' '}
          <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
            AGENCY BD
          </span>
        </div>

        {showTagline && (
          <div className="mt-1">
            <span className="text-[10px] sm:text-xs text-slate-400 font-medium tracking-wide block">
              Experts in Facebook & Instagram Boosting • Result-Driven Digital Growth
            </span>
            <div className="h-[2px] w-full bg-gradient-to-r from-cyan-400 via-emerald-400 to-transparent mt-0.5 rounded-full" />
          </div>
        )}
      </div>
    </div>
  );
};
