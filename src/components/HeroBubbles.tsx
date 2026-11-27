import React, { useMemo } from 'react';
import { Theme } from '../types';

interface HeroBubblesProps {
  theme: Theme;
}

interface Particle {
  id: number;
  direction: 'ltr' | 'rtl';
  startY: number; // percentage from top (0-100%)
  size: number; // in pixels (3px to 11px)
  colorType: 'cyan' | 'blue' | 'emerald' | 'teal' | 'gradient';
  duration: number; // seconds (20s to 50s)
  delay: number; // seconds
  glow: boolean;
  opacity: number;
}

export const HeroBubbles: React.FC<HeroBubblesProps> = ({ theme }) => {
  const isDark = theme === 'dark';

  // 68 continuous flowing digital particles and bubbles
  const particles: Particle[] = useMemo(() => {
    return [
      // -------------------------------------------------------------
      // BATCH 1: Left-to-Right Streams
      // -------------------------------------------------------------
      { id: 1, direction: 'ltr', startY: 6, size: 6, colorType: 'cyan', duration: 28, delay: -5, glow: true, opacity: 0.75 },
      { id: 2, direction: 'ltr', startY: 11, size: 4, colorType: 'emerald', duration: 34, delay: -18, glow: true, opacity: 0.7 },
      { id: 3, direction: 'ltr', startY: 16, size: 8, colorType: 'gradient', duration: 32, delay: -10, glow: true, opacity: 0.8 },
      { id: 4, direction: 'ltr', startY: 21, size: 5, colorType: 'teal', duration: 38, delay: -24, glow: false, opacity: 0.65 },
      { id: 5, direction: 'ltr', startY: 26, size: 9, colorType: 'blue', duration: 30, delay: -14, glow: true, opacity: 0.7 },
      { id: 6, direction: 'ltr', startY: 31, size: 4, colorType: 'cyan', duration: 42, delay: -30, glow: false, opacity: 0.6 },
      { id: 7, direction: 'ltr', startY: 36, size: 7, colorType: 'emerald', duration: 26, delay: -8, glow: true, opacity: 0.75 },
      { id: 8, direction: 'ltr', startY: 41, size: 5, colorType: 'gradient', duration: 36, delay: -22, glow: true, opacity: 0.7 },
      { id: 9, direction: 'ltr', startY: 47, size: 10, colorType: 'cyan', duration: 31, delay: -12, glow: true, opacity: 0.8 },
      { id: 10, direction: 'ltr', startY: 53, size: 4, colorType: 'blue', duration: 40, delay: -28, glow: false, opacity: 0.6 },
      { id: 11, direction: 'ltr', startY: 59, size: 6, colorType: 'teal', duration: 33, delay: -16, glow: true, opacity: 0.7 },
      { id: 12, direction: 'ltr', startY: 65, size: 5, colorType: 'emerald', duration: 29, delay: -4, glow: false, opacity: 0.65 },
      { id: 13, direction: 'ltr', startY: 71, size: 8, colorType: 'gradient', duration: 35, delay: -19, glow: true, opacity: 0.8 },
      { id: 14, direction: 'ltr', startY: 77, size: 4, colorType: 'cyan', duration: 41, delay: -27, glow: false, opacity: 0.6 },
      { id: 15, direction: 'ltr', startY: 83, size: 7, colorType: 'blue', duration: 27, delay: -11, glow: true, opacity: 0.75 },
      { id: 16, direction: 'ltr', startY: 89, size: 5, colorType: 'teal', duration: 37, delay: -23, glow: false, opacity: 0.65 },
      { id: 17, direction: 'ltr', startY: 94, size: 9, colorType: 'emerald', duration: 30, delay: -6, glow: true, opacity: 0.75 },

      // -------------------------------------------------------------
      // BATCH 2: Right-to-Left Streams
      // -------------------------------------------------------------
      { id: 18, direction: 'rtl', startY: 8, size: 7, colorType: 'emerald', duration: 33, delay: -12, glow: true, opacity: 0.75 },
      { id: 19, direction: 'rtl', startY: 14, size: 5, colorType: 'cyan', duration: 39, delay: -26, glow: false, opacity: 0.65 },
      { id: 20, direction: 'rtl', startY: 19, size: 9, colorType: 'blue', duration: 29, delay: -7, glow: true, opacity: 0.8 },
      { id: 21, direction: 'rtl', startY: 24, size: 4, colorType: 'gradient', duration: 44, delay: -32, glow: true, opacity: 0.7 },
      { id: 22, direction: 'rtl', startY: 29, size: 8, colorType: 'teal', duration: 31, delay: -15, glow: true, opacity: 0.75 },
      { id: 23, direction: 'rtl', startY: 34, size: 5, colorType: 'cyan', duration: 37, delay: -21, glow: false, opacity: 0.6 },
      { id: 24, direction: 'rtl', startY: 39, size: 7, colorType: 'emerald', duration: 27, delay: -9, glow: true, opacity: 0.75 },
      { id: 25, direction: 'rtl', startY: 45, size: 4, colorType: 'blue', duration: 41, delay: -29, glow: false, opacity: 0.6 },
      { id: 26, direction: 'rtl', startY: 51, size: 8, colorType: 'gradient', duration: 35, delay: -17, glow: true, opacity: 0.8 },
      { id: 27, direction: 'rtl', startY: 57, size: 6, colorType: 'cyan', duration: 30, delay: -3, glow: true, opacity: 0.7 },
      { id: 28, direction: 'rtl', startY: 63, size: 5, colorType: 'teal', duration: 36, delay: -25, glow: false, opacity: 0.65 },
      { id: 29, direction: 'rtl', startY: 69, size: 9, colorType: 'blue', duration: 28, delay: -13, glow: true, opacity: 0.75 },
      { id: 30, direction: 'rtl', startY: 75, size: 4, colorType: 'emerald', duration: 43, delay: -31, glow: false, opacity: 0.6 },
      { id: 31, direction: 'rtl', startY: 81, size: 7, colorType: 'cyan', duration: 32, delay: -14, glow: true, opacity: 0.75 },
      { id: 32, direction: 'rtl', startY: 87, size: 5, colorType: 'gradient', duration: 38, delay: -20, glow: true, opacity: 0.7 },
      { id: 33, direction: 'rtl', startY: 93, size: 8, colorType: 'teal', duration: 29, delay: -8, glow: true, opacity: 0.75 },

      // -------------------------------------------------------------
      // BATCH 3: Additional 40 Micro Bubbles & Particles (Requested)
      // -------------------------------------------------------------
      { id: 34, direction: 'ltr', startY: 5, size: 4, colorType: 'teal', duration: 27, delay: -15, glow: true, opacity: 0.7 },
      { id: 35, direction: 'ltr', startY: 9, size: 3, colorType: 'cyan', duration: 45, delay: -21, glow: false, opacity: 0.55 },
      { id: 36, direction: 'ltr', startY: 13, size: 6, colorType: 'blue', duration: 33, delay: -8, glow: true, opacity: 0.75 },
      { id: 37, direction: 'ltr', startY: 17, size: 4, colorType: 'emerald', duration: 39, delay: -33, glow: false, opacity: 0.6 },
      { id: 38, direction: 'ltr', startY: 23, size: 5, colorType: 'gradient', duration: 31, delay: -17, glow: true, opacity: 0.8 },
      { id: 39, direction: 'ltr', startY: 27, size: 3, colorType: 'cyan', duration: 47, delay: -3, glow: false, opacity: 0.55 },
      { id: 40, direction: 'ltr', startY: 33, size: 7, colorType: 'teal', duration: 29, delay: -26, glow: true, opacity: 0.7 },
      { id: 41, direction: 'ltr', startY: 37, size: 4, colorType: 'blue', duration: 43, delay: -12, glow: false, opacity: 0.6 },
      { id: 42, direction: 'ltr', startY: 43, size: 6, colorType: 'emerald', duration: 35, delay: -29, glow: true, opacity: 0.75 },
      { id: 43, direction: 'ltr', startY: 49, size: 3, colorType: 'cyan', duration: 49, delay: -7, glow: false, opacity: 0.5 },
      { id: 44, direction: 'ltr', startY: 55, size: 8, colorType: 'gradient', duration: 30, delay: -22, glow: true, opacity: 0.8 },
      { id: 45, direction: 'ltr', startY: 61, size: 4, colorType: 'teal', duration: 41, delay: -16, glow: false, opacity: 0.6 },
      { id: 46, direction: 'ltr', startY: 67, size: 6, colorType: 'blue', duration: 34, delay: -34, glow: true, opacity: 0.75 },
      { id: 47, direction: 'ltr', startY: 73, size: 3, colorType: 'emerald', duration: 48, delay: -10, glow: false, opacity: 0.55 },
      { id: 48, direction: 'ltr', startY: 79, size: 7, colorType: 'cyan', duration: 28, delay: -25, glow: true, opacity: 0.75 },
      { id: 49, direction: 'ltr', startY: 85, size: 4, colorType: 'gradient', duration: 44, delay: -5, glow: true, opacity: 0.7 },
      { id: 50, direction: 'ltr', startY: 91, size: 5, colorType: 'teal', duration: 36, delay: -18, glow: false, opacity: 0.65 },
      { id: 51, direction: 'ltr', startY: 96, size: 3, colorType: 'blue', duration: 50, delay: -30, glow: false, opacity: 0.5 },

      // Right-to-Left Additional Streams
      { id: 52, direction: 'rtl', startY: 7, size: 4, colorType: 'blue', duration: 32, delay: -18, glow: false, opacity: 0.6 },
      { id: 53, direction: 'rtl', startY: 12, size: 6, colorType: 'cyan', duration: 28, delay: -4, glow: true, opacity: 0.75 },
      { id: 54, direction: 'rtl', startY: 15, size: 3, colorType: 'emerald', duration: 46, delay: -28, glow: false, opacity: 0.55 },
      { id: 55, direction: 'rtl', startY: 22, size: 7, colorType: 'gradient', duration: 34, delay: -14, glow: true, opacity: 0.8 },
      { id: 56, direction: 'rtl', startY: 28, size: 4, colorType: 'teal', duration: 40, delay: -31, glow: false, opacity: 0.6 },
      { id: 57, direction: 'rtl', startY: 32, size: 5, colorType: 'blue', duration: 30, delay: -9, glow: true, opacity: 0.7 },
      { id: 58, direction: 'rtl', startY: 38, size: 3, colorType: 'cyan', duration: 48, delay: -23, glow: false, opacity: 0.55 },
      { id: 59, direction: 'rtl', startY: 44, size: 8, colorType: 'emerald', duration: 29, delay: -16, glow: true, opacity: 0.75 },
      { id: 60, direction: 'rtl', startY: 48, size: 4, colorType: 'gradient', duration: 42, delay: -6, glow: true, opacity: 0.7 },
      { id: 61, direction: 'rtl', startY: 54, size: 6, colorType: 'teal', duration: 35, delay: -27, glow: false, opacity: 0.65 },
      { id: 62, direction: 'rtl', startY: 60, size: 3, colorType: 'blue', duration: 47, delay: -11, glow: false, opacity: 0.5 },
      { id: 63, direction: 'rtl', startY: 66, size: 7, colorType: 'cyan', duration: 31, delay: -35, glow: true, opacity: 0.75 },
      { id: 64, direction: 'rtl', startY: 70, size: 4, colorType: 'emerald', duration: 43, delay: -20, glow: false, opacity: 0.6 },
      { id: 65, direction: 'rtl', startY: 76, size: 8, colorType: 'gradient', duration: 33, delay: -2, glow: true, opacity: 0.8 },
      { id: 66, direction: 'rtl', startY: 82, size: 5, colorType: 'teal', duration: 37, delay: -24, glow: false, opacity: 0.65 },
      { id: 67, direction: 'rtl', startY: 86, size: 3, colorType: 'blue', duration: 49, delay: -15, glow: false, opacity: 0.5 },
      { id: 68, direction: 'rtl', startY: 92, size: 6, colorType: 'cyan', duration: 29, delay: -32, glow: true, opacity: 0.75 },
    ];
  }, []);

  // Helper to get color classes / inline gradients
  const getParticleStyle = (p: Particle) => {
    let background = '#06B6D4';
    let boxShadow = 'none';

    if (p.colorType === 'cyan') {
      background = isDark ? '#22D3EE' : '#0891B2';
      if (p.glow) boxShadow = isDark ? '0 0 10px rgba(34,211,238,0.7), 0 0 2px #22D3EE' : '0 0 8px rgba(8,145,178,0.5)';
    } else if (p.colorType === 'emerald') {
      background = isDark ? '#34D399' : '#059669';
      if (p.glow) boxShadow = isDark ? '0 0 10px rgba(52,211,153,0.7), 0 0 2px #34D399' : '0 0 8px rgba(5,150,105,0.5)';
    } else if (p.colorType === 'blue') {
      background = isDark ? '#60A5FA' : '#2563EB';
      if (p.glow) boxShadow = isDark ? '0 0 10px rgba(96,165,250,0.7), 0 0 2px #60A5FA' : '0 0 8px rgba(37,99,235,0.5)';
    } else if (p.colorType === 'teal') {
      background = isDark ? '#2DD4BF' : '#0D9488';
      if (p.glow) boxShadow = isDark ? '0 0 8px rgba(45,212,191,0.6)' : '0 0 6px rgba(13,148,136,0.4)';
    } else if (p.colorType === 'gradient') {
      background = isDark
        ? 'linear-gradient(135deg, #22D3EE 0%, #34D399 100%)'
        : 'linear-gradient(135deg, #06B6D4 0%, #10B981 100%)';
      if (p.glow) boxShadow = isDark ? '0 0 10px rgba(34,211,238,0.6)' : '0 0 8px rgba(6,182,212,0.4)';
    }

    return {
      background,
      boxShadow,
      opacity: isDark ? p.opacity : p.opacity * 0.85,
    };
  };

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none overflow-hidden select-none -z-0"
    >
      {/* ------------------------------------------------------------- */}
      {/* 1. SOFT AMBIENT RADIAL COLOR MISTS (Subtle Depth Atmosphere)  */}
      {/* ------------------------------------------------------------- */}
      <div
        className={`absolute top-[-5%] left-1/2 -translate-x-1/2 w-[650px] sm:w-[950px] lg:w-[1150px] h-[400px] sm:h-[500px] rounded-full blur-[110px] sm:blur-[140px] pointer-events-none transition-opacity duration-700 ${
          isDark
            ? 'opacity-40 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.18)_0%,rgba(37,99,235,0.12)_45%,rgba(16,185,129,0.06)_75%,transparent_100%)]'
            : 'opacity-25 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.14)_0%,rgba(59,130,246,0.08)_45%,rgba(16,185,129,0.05)_75%,transparent_100%)]'
        }`}
      />

      {/* ------------------------------------------------------------- */}
      {/* 2. CONTINUOUS TRAVELING DIGITAL MARKETING DATA BUBBLES/ORBS    */}
      {/* ------------------------------------------------------------- */}
      {particles.map((p) => {
        const isLTR = p.direction === 'ltr';
        const style = getParticleStyle(p);

        return (
          <div
            key={p.id}
            className={`absolute rounded-full ${
              isLTR ? 'animate-particle-ltr' : 'animate-particle-rtl'
            } ${p.id > 32 ? 'hidden sm:block' : ''}`}
            style={{
              top: `${p.startY}%`,
              left: isLTR ? '-5vw' : '105vw',
              width: `${p.size}px`,
              height: `${p.size}px`,
              ['--duration' as any]: `${p.duration}s`,
              ['--delay' as any]: `${p.delay}s`,
              ...style,
            }}
          />
        );
      })}

      {/* ------------------------------------------------------------- */}
      {/* 3. SUBTLE AMBIENT PULSING SATELLITE NODES (Fixed spatial depth)*/}
      {/* ------------------------------------------------------------- */}
      {/* Node A (Upper Left) */}
      <div
        className="absolute top-[14%] left-[10%] w-2 h-2 rounded-full bg-cyan-400/80 animate-particle-pulse"
        style={{
          ['--duration' as any]: '5s',
          ['--delay' as any]: '0s',
          boxShadow: isDark ? '0 0 10px rgba(34,211,238,0.8)' : '0 0 6px rgba(6,182,212,0.5)',
        }}
      />

      {/* Node B (Upper Right) */}
      <div
        className="absolute top-[16%] right-[12%] w-2.5 h-2.5 rounded-full bg-emerald-400/80 animate-particle-pulse"
        style={{
          ['--duration' as any]: '6.5s',
          ['--delay' as any]: '1.5s',
          boxShadow: isDark ? '0 0 10px rgba(52,211,153,0.8)' : '0 0 6px rgba(16,185,129,0.5)',
        }}
      />

      {/* Node C (Mid Left) */}
      <div
        className="hidden md:block absolute top-[54%] left-[6%] w-2 h-2 rounded-full bg-blue-400/70 animate-particle-pulse"
        style={{
          ['--duration' as any]: '7s',
          ['--delay' as any]: '2s',
          boxShadow: isDark ? '0 0 8px rgba(96,165,250,0.8)' : '0 0 5px rgba(37,99,235,0.5)',
        }}
      />

      {/* Node D (Mid Right) */}
      <div
        className="hidden md:block absolute top-[58%] right-[7%] w-2 h-2 rounded-full bg-teal-300/70 animate-particle-pulse"
        style={{
          ['--duration' as any]: '6s',
          ['--delay' as any]: '0.8s',
          boxShadow: isDark ? '0 0 8px rgba(45,212,191,0.8)' : '0 0 5px rgba(13,148,136,0.5)',
        }}
      />
    </div>
  );
};
