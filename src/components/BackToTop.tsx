import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { Theme } from '../types';

interface BackToTopProps {
  theme: Theme;
}

export const BackToTop: React.FC<BackToTopProps> = ({ theme }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 12 }}
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.9 }}
          transition={{ duration: 0.2 }}
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          className={`fixed bottom-6 left-6 z-40 p-3 rounded-2xl border shadow-xl cursor-pointer ${
            theme === 'dark'
              ? 'bg-[#0B1120]/90 border-slate-700/80 text-cyan-400 hover:border-cyan-400 hover:bg-[#0E172E] shadow-black/60'
              : 'bg-white/95 border-slate-200 text-cyan-700 hover:border-cyan-500 hover:bg-slate-50 shadow-slate-300'
          }`}
        >
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};
