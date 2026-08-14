import React, { useState, useEffect } from 'react';
import { Theme, Language } from '../types';
import { Sparkles } from 'lucide-react';

interface HeroMarketingTypewriterProps {
  theme: Theme;
  lang: Language;
}

const MARKETING_TERMS_EN = [
  'Facebook Ads',
  'Google Ads',
  'YouTube Marketing',
  'TikTok Ads',
  'SEO & Ranking',
  'Lead Generation',
  'Meta Pixel & CAPI',
  'E-Commerce Growth',
];

const MARKETING_TERMS_BN = [
  'Facebook Ads',
  'Google Ads',
  'YouTube Marketing',
  'TikTok Ads',
  'SEO ও র‍্যাঙ্কিং',
  'Lead Generation',
  'Meta Pixel ও CAPI',
  'ই-কমার্স গ্রোথ',
];

export const HeroMarketingTypewriter: React.FC<HeroMarketingTypewriterProps> = ({ theme, lang }) => {
  const isDark = theme === 'dark';
  const terms = lang === 'bn' ? MARKETING_TERMS_BN : MARKETING_TERMS_EN;

  const [termIndex, setTermIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentFullTerm = terms[termIndex % terms.length];
    let timer: NodeJS.Timeout;

    if (!isDeleting) {
      // Typing phase: smooth, steady character entry
      if (displayText.length < currentFullTerm.length) {
        timer = setTimeout(() => {
          setDisplayText(currentFullTerm.slice(0, displayText.length + 1));
        }, 90);
      } else {
        // Finished typing word: pause before starting to erase
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 2200);
      }
    } else {
      // Deleting phase: smooth, slight faster backspace
      if (displayText.length > 0) {
        timer = setTimeout(() => {
          setDisplayText(currentFullTerm.slice(0, displayText.length - 1));
        }, 45);
      } else {
        // Finished deleting word: pause briefly, then advance to next term
        setIsDeleting(false);
        setTermIndex((prev) => (prev + 1) % terms.length);
      }
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, termIndex, terms]);

  return (
    <div className="flex items-center justify-center my-5">
      <div
        className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border shadow-sm backdrop-blur-md transition-all duration-300 ${
          isDark
            ? 'bg-[#0B1120]/80 border-cyan-500/30 text-slate-100 shadow-cyan-950/40'
            : 'bg-white/90 border-cyan-300/80 text-slate-900 shadow-cyan-500/10'
        }`}
      >
        {/* Sparkle Brand Accent */}
        <div className="flex items-center gap-1.5 shrink-0 text-cyan-400">
          <Sparkles className="w-3.5 h-3.5" />
          <span
            className={`text-xs font-semibold uppercase tracking-wider ${
              isDark ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            {lang === 'bn' ? 'স্পেশালাইজেশন' : 'Specializing in'}
          </span>
        </div>

        <span className={`text-xs ${isDark ? 'text-slate-600' : 'text-slate-300'}`}>•</span>

        {/* Fixed Width Text Container To Completely Prevent Layout Shifts */}
        <div className="w-[170px] sm:w-[210px] text-left flex items-center justify-start overflow-hidden">
          <span className="font-bold text-xs sm:text-sm bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent truncate">
            {displayText}
          </span>
          {/* Subtle Blinking Cursor */}
          <span
            className={`inline-block w-[2px] h-3.5 sm:h-4 ml-0.5 animate-cursor-blink ${
              isDark ? 'bg-cyan-400' : 'bg-cyan-600'
            }`}
          />
        </div>
      </div>
    </div>
  );
};
