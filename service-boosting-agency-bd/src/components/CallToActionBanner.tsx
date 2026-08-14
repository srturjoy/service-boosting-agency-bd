import React from 'react';
import { motion } from 'motion/react';
import { Language, Theme } from '../types';
import { translations } from '../data/translations';
import { MAIN_WEBSITE_URL, getGeneralWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';
import { ArrowRight, ExternalLink, Sparkles, Zap } from 'lucide-react';

interface CallToActionBannerProps {
  lang: Language;
  theme: Theme;
}

export const CallToActionBanner: React.FC<CallToActionBannerProps> = ({ lang, theme }) => {
  const t = translations[lang];

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
          className="relative rounded-3xl p-8 sm:p-12 overflow-hidden bg-gradient-to-r from-[#0b1b36] via-[#09223b] to-[#06242b] border border-cyan-500/30 shadow-2xl"
        >
          {/* Ambient Lighting with floating pulse */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/20 blur-3xl rounded-full pointer-events-none animate-pulse" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/15 blur-3xl rounded-full pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-400/20 text-cyan-300 border border-cyan-400/30 mb-4">
              <Zap className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'Fast WhatsApp Direct Onboarding' : 'দ্রুত হোয়াটসঅ্যাপ অনবোর্ডিং'}</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight mb-4 leading-tight">
              {t.banners.banner3Title}
            </h2>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed mb-8 max-w-2xl mx-auto font-medium">
              {t.banners.banner3Desc}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <motion.a
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                href={getGeneralWhatsAppUrl(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 rounded-2xl text-xs sm:text-sm font-black text-white bg-[#25D366] hover:bg-[#20bd5a] shadow-xl shadow-[#25D366]/40 inline-flex items-center gap-2 transition-all cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{t.banners.chatWhatsApp}</span>
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="#services"
                className="px-6 py-3.5 rounded-2xl text-xs sm:text-sm font-bold border border-slate-600 bg-slate-800/90 text-white hover:bg-slate-700 hover:border-slate-500 inline-flex items-center gap-2 transition-all cursor-pointer"
              >
                <span>{t.banners.exploreCatalog}</span>
                <ArrowRight className="w-4 h-4" />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href={MAIN_WEBSITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3.5 rounded-2xl text-xs sm:text-sm font-bold border border-slate-700 bg-slate-900/80 text-slate-200 hover:text-white hover:border-slate-500 inline-flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <span>{t.banners.visitMain}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
