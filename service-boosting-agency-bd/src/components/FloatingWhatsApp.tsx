import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Language, Theme } from '../types';
import { translations } from '../data/translations';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';
import { X } from 'lucide-react';

interface FloatingWhatsAppProps {
  lang: Language;
  theme: Theme;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ lang, theme }) => {
  const [showTooltip, setShowTooltip] = useState(true);
  const t = translations[lang];

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2 pointer-events-auto">
      {/* Mini Tooltip Prompt with smooth exit */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-bold shadow-2xl border ${
              theme === 'dark'
                ? 'bg-[#0f172a] border-emerald-500/30 text-slate-100 shadow-emerald-950/40'
                : 'bg-white border-emerald-200 text-slate-900 shadow-slate-300'
            }`}
          >
            <div className="w-5 h-5 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
              <WhatsAppIcon className="w-3.5 h-3.5" />
            </div>
            <span>
              {lang === 'en'
                ? 'Chat on WhatsApp'
                : 'হোয়াটসঅ্যাপে কথা বলুন'}
            </span>
            <button
              type="button"
              onClick={() => setShowTooltip(false)}
              className="text-slate-400 hover:text-slate-200 p-0.5 ml-1 transition-colors cursor-pointer"
              aria-label="Dismiss tooltip"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Button */}
      <motion.a
        id="floating-whatsapp-btn"
        whileHover={{ scale: 1.12, rotate: [0, -6, 6, 0] }}
        whileTap={{ scale: 0.92 }}
        animate={{ y: [0, -5, 0] }}
        transition={{
          y: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
        }}
        href={getGeneralWhatsAppUrl(lang)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="WhatsApp: +880 1888 360 488"
        className="group relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-2xl shadow-[#25D366]/50 hover:shadow-[#25D366]/70 transition-colors cursor-pointer border-2 border-white/20"
      >
        {/* Pulse beacon for online status */}
        <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-400 border-2 border-slate-900"></span>
        </span>
        <WhatsAppIcon className="w-8 h-8 sm:w-9 sm:h-9 drop-shadow-md" />
      </motion.a>
    </div>
  );
};
