import React from 'react';
import { motion } from 'motion/react';
import { Service, Language, Theme } from '../types';
import { translations } from '../data/translations';
import { getWhatsAppUrlForService } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';
import { ServiceIcon } from './ServiceIcon';
import { TypewriterText } from './TypewriterText';
import {
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Zap,
} from 'lucide-react';

interface ServiceCardProps {
  service: Service;
  lang: Language;
  theme: Theme;
  onOpenDetails: (service: Service) => void;
  index?: number;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  lang,
  theme,
  onOpenDetails,
  index = 0,
}) => {
  const t = translations[lang];
  const whatsAppUrl = getWhatsAppUrlForService(service, lang);

  // Platform dynamic theme styling configuration (colors, accents, glowing borders)
  const getCardThemeConfig = (platform: string, category: string) => {
    if (platform === 'facebook' || platform === 'meta') {
      return {
        label: platform === 'meta' ? 'META ADS' : 'FACEBOOK ADS',
        iconBg: theme === 'dark' ? 'bg-blue-500/15 text-blue-300 border-blue-500/30 group-hover:bg-blue-500/25 group-hover:border-blue-400/50' : 'bg-blue-50 text-blue-800 border-blue-200 group-hover:bg-blue-100 group-hover:border-blue-400',
        badgeColor: theme === 'dark' ? 'bg-blue-950/70 text-blue-300 border-blue-500/30' : 'bg-blue-50 text-blue-900 border-blue-200 font-bold',
        accentGlow: theme === 'dark' ? 'hover:border-blue-500/60 hover:shadow-[0_12px_36px_rgba(59,130,246,0.18)]' : 'hover:border-blue-400 hover:shadow-[0_12px_30px_rgba(59,130,246,0.12)]',
        topGradient: 'from-blue-500 via-cyan-400 to-transparent',
        accentText: theme === 'dark' ? 'group-hover:text-blue-300' : 'group-hover:text-blue-700',
      };
    }
    if (platform === 'instagram') {
      return {
        label: 'INSTAGRAM ADS',
        iconBg: theme === 'dark' ? 'bg-pink-500/15 text-pink-300 border-pink-500/30 group-hover:bg-pink-500/25 group-hover:border-pink-400/50' : 'bg-pink-50 text-pink-800 border-pink-200 group-hover:bg-pink-100 group-hover:border-pink-400',
        badgeColor: theme === 'dark' ? 'bg-pink-950/70 text-pink-300 border-pink-500/30' : 'bg-pink-50 text-pink-900 border-pink-200 font-bold',
        accentGlow: theme === 'dark' ? 'hover:border-pink-500/60 hover:shadow-[0_12px_36px_rgba(236,72,153,0.18)]' : 'hover:border-pink-400 hover:shadow-[0_12px_30px_rgba(236,72,153,0.12)]',
        topGradient: 'from-pink-500 via-rose-400 to-transparent',
        accentText: theme === 'dark' ? 'group-hover:text-pink-300' : 'group-hover:text-pink-700',
      };
    }
    if (platform === 'youtube') {
      return {
        label: 'YOUTUBE MARKETING',
        iconBg: theme === 'dark' ? 'bg-red-500/15 text-red-300 border-red-500/30 group-hover:bg-red-500/25 group-hover:border-red-400/50' : 'bg-red-50 text-red-800 border-red-200 group-hover:bg-red-100 group-hover:border-red-400',
        badgeColor: theme === 'dark' ? 'bg-red-950/70 text-red-300 border-red-500/30' : 'bg-red-50 text-red-900 border-red-200 font-bold',
        accentGlow: theme === 'dark' ? 'hover:border-red-500/60 hover:shadow-[0_12px_36px_rgba(239,68,68,0.18)]' : 'hover:border-red-400 hover:shadow-[0_12px_30px_rgba(239,68,68,0.12)]',
        topGradient: 'from-red-500 via-amber-400 to-transparent',
        accentText: theme === 'dark' ? 'group-hover:text-red-300' : 'group-hover:text-red-700',
      };
    }
    if (platform === 'google') {
      return {
        label: 'GOOGLE ADS',
        iconBg: theme === 'dark' ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30 group-hover:bg-emerald-500/25 group-hover:border-emerald-400/50' : 'bg-emerald-50 text-emerald-800 border-emerald-200 group-hover:bg-emerald-100 group-hover:border-emerald-400',
        badgeColor: theme === 'dark' ? 'bg-emerald-950/70 text-emerald-300 border-emerald-500/30' : 'bg-emerald-50 text-emerald-900 border-emerald-200 font-bold',
        accentGlow: theme === 'dark' ? 'hover:border-emerald-500/60 hover:shadow-[0_12px_36px_rgba(16,185,129,0.18)]' : 'hover:border-emerald-400 hover:shadow-[0_12px_30px_rgba(16,185,129,0.12)]',
        topGradient: 'from-emerald-500 via-teal-400 to-transparent',
        accentText: theme === 'dark' ? 'group-hover:text-emerald-300' : 'group-hover:text-emerald-700',
      };
    }
    if (platform === 'tiktok') {
      return {
        label: 'TIKTOK ADS',
        iconBg: theme === 'dark' ? 'bg-purple-500/15 text-purple-300 border-purple-500/30 group-hover:bg-purple-500/25 group-hover:border-purple-400/50' : 'bg-purple-50 text-purple-800 border-purple-200 group-hover:bg-purple-100 group-hover:border-purple-400',
        badgeColor: theme === 'dark' ? 'bg-purple-950/70 text-purple-300 border-purple-500/30' : 'bg-purple-50 text-purple-900 border-purple-200 font-bold',
        accentGlow: theme === 'dark' ? 'hover:border-purple-500/60 hover:shadow-[0_12px_36px_rgba(168,85,247,0.18)]' : 'hover:border-purple-400 hover:shadow-[0_12px_30px_rgba(168,85,247,0.12)]',
        topGradient: 'from-purple-500 via-pink-400 to-transparent',
        accentText: theme === 'dark' ? 'group-hover:text-purple-300' : 'group-hover:text-purple-700',
      };
    }
    if (category === 'tracking' || platform === 'analytics') {
      return {
        label: 'CAPI & TRACKING',
        iconBg: theme === 'dark' ? 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30 group-hover:bg-indigo-500/25 group-hover:border-indigo-400/50' : 'bg-indigo-50 text-indigo-800 border-indigo-200 group-hover:bg-indigo-100 group-hover:border-indigo-400',
        badgeColor: theme === 'dark' ? 'bg-indigo-950/70 text-indigo-300 border-indigo-500/30' : 'bg-indigo-50 text-indigo-900 border-indigo-200 font-bold',
        accentGlow: theme === 'dark' ? 'hover:border-indigo-500/60 hover:shadow-[0_12px_36px_rgba(99,102,241,0.18)]' : 'hover:border-indigo-400 hover:shadow-[0_12px_30px_rgba(99,102,241,0.12)]',
        topGradient: 'from-indigo-500 via-cyan-400 to-transparent',
        accentText: theme === 'dark' ? 'group-hover:text-indigo-300' : 'group-hover:text-indigo-700',
      };
    }
    if (category === 'creative') {
      return {
        label: 'CREATIVE DESIGN',
        iconBg: theme === 'dark' ? 'bg-amber-500/15 text-amber-300 border-amber-500/30 group-hover:bg-amber-500/25 group-hover:border-amber-400/50' : 'bg-amber-50 text-amber-800 border-amber-200 group-hover:bg-amber-100 group-hover:border-amber-400',
        badgeColor: theme === 'dark' ? 'bg-amber-950/70 text-amber-300 border-amber-500/30' : 'bg-amber-50 text-amber-900 border-amber-200 font-bold',
        accentGlow: theme === 'dark' ? 'hover:border-amber-500/60 hover:shadow-[0_12px_36px_rgba(245,158,11,0.18)]' : 'hover:border-amber-400 hover:shadow-[0_12px_30px_rgba(245,158,11,0.12)]',
        topGradient: 'from-amber-500 via-orange-400 to-transparent',
        accentText: theme === 'dark' ? 'group-hover:text-amber-300' : 'group-hover:text-amber-700',
      };
    }
    if (category === 'digital-other' || service.slug.includes('seo')) {
      return {
        label: 'SEO & GROWTH',
        iconBg: theme === 'dark' ? 'bg-teal-500/15 text-teal-300 border-teal-500/30 group-hover:bg-teal-500/25 group-hover:border-teal-400/50' : 'bg-teal-50 text-teal-800 border-teal-200 group-hover:bg-teal-100 group-hover:border-teal-400',
        badgeColor: theme === 'dark' ? 'bg-teal-950/70 text-teal-300 border-teal-500/30' : 'bg-teal-50 text-teal-900 border-teal-200 font-bold',
        accentGlow: theme === 'dark' ? 'hover:border-teal-500/60 hover:shadow-[0_12px_36px_rgba(20,184,166,0.18)]' : 'hover:border-teal-400 hover:shadow-[0_12px_30px_rgba(20,184,166,0.12)]',
        topGradient: 'from-teal-500 via-cyan-400 to-transparent',
        accentText: theme === 'dark' ? 'group-hover:text-teal-300' : 'group-hover:text-teal-700',
      };
    }
    // Default Digital Solution
    return {
      label: 'DIGITAL GROWTH',
      iconBg: theme === 'dark' ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30 group-hover:bg-cyan-500/25 group-hover:border-cyan-400/50' : 'bg-cyan-50 text-cyan-800 border-cyan-200 group-hover:bg-cyan-100 group-hover:border-cyan-400',
      badgeColor: theme === 'dark' ? 'bg-cyan-950/70 text-cyan-300 border-cyan-500/30' : 'bg-cyan-50 text-cyan-900 border-cyan-200 font-bold',
      accentGlow: theme === 'dark' ? 'hover:border-cyan-500/60 hover:shadow-[0_12px_36px_rgba(6,182,212,0.18)]' : 'hover:border-cyan-400 hover:shadow-[0_12px_30px_rgba(6,182,212,0.12)]',
      topGradient: 'from-cyan-500 via-teal-400 to-transparent',
      accentText: theme === 'dark' ? 'group-hover:text-cyan-300' : 'group-hover:text-cyan-700',
    };
  };

  const styleConfig = getCardThemeConfig(service.platform, service.categoryId);
  const deliverables = lang === 'en' || !service.deliverablesBn ? service.deliverables : service.deliverablesBn;

  return (
    <motion.div
      id={`service-${service.slug}`}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.3, delay: Math.min((index % 6) * 0.04, 0.2) }}
      whileHover={{ y: -6, transition: { duration: 0.2, ease: 'easeOut' } }}
      className={`group relative flex flex-col justify-between rounded-2xl sm:rounded-3xl p-3 sm:p-5 md:p-6 border transition-all duration-300 overflow-hidden ${styleConfig.accentGlow} ${
        theme === 'dark'
          ? 'bg-[#0B1120]/95 border-slate-700/80 shadow-lg shadow-black/40'
          : 'bg-white border-slate-200/90 shadow-sm'
      }`}
    >
      {/* Dynamic top edge gradient highlight */}
      <div
        className={`absolute top-0 left-0 right-0 h-0.5 sm:h-1 bg-gradient-to-r ${styleConfig.topGradient} opacity-70 group-hover:opacity-100 transition-opacity duration-300`}
      />

      {/* Ambient background glow on hover */}
      <div
        className={`absolute -right-10 -top-10 w-36 h-36 rounded-full bg-gradient-to-br ${styleConfig.topGradient} blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-400 pointer-events-none`}
      />

      {/* Main Content Area */}
      <div className="relative z-10 flex-1 flex flex-col">
        {/* Top Badges & Service Icon Header */}
        <div className="flex items-center justify-between gap-1.5 sm:gap-2 mb-2 sm:mb-4">
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            {/* Dynamic Animated Specialized Service Icon */}
            <div
              className={`w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl flex items-center justify-center border shrink-0 transition-all duration-200 group-hover:scale-105 ${styleConfig.iconBg}`}
            >
              <ServiceIcon
                platform={service.platform}
                category={service.categoryId}
                slug={service.slug}
                className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 transition-transform duration-200 group-hover:rotate-3"
              />
            </div>

            {/* Platform / Service Domain Tag with typewriter/text reveal */}
            <span
              className={`inline-flex items-center gap-1 text-[9px] sm:text-[11px] font-bold px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-md sm:rounded-lg border transition-colors truncate ${styleConfig.badgeColor}`}
            >
              <span className="truncate">{styleConfig.label}</span>
            </span>
          </div>

          {/* Popular / Best Value Highlight Tag */}
          {service.badge && (
            <span className="hidden xs:inline-flex sm:inline-flex items-center gap-1 text-[8px] sm:text-[10px] font-black px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 text-slate-950 shadow-xs shrink-0 transition-transform group-hover:scale-105">
              <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
              <span className="truncate max-w-[55px] sm:max-w-none">{lang === 'en' ? service.badge : service.badgeBn || service.badge}</span>
            </span>
          )}
        </div>

        {/* Service Title with High-Contrast Typography */}
        <h3
          className={`text-xs sm:text-lg md:text-xl font-extrabold tracking-tight mb-1 transition-colors duration-200 leading-snug line-clamp-2 min-h-[2.4em] sm:min-h-0 ${
            theme === 'dark'
              ? `text-white ${styleConfig.accentText}`
              : `text-slate-950 ${styleConfig.accentText}`
          }`}
        >
          {service.name}
        </h3>

        {/* Subtitle in Alternate Language */}
        <p
          className={`text-[10px] sm:text-xs mb-1.5 sm:mb-3 font-semibold line-clamp-1 ${
            theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
          }`}
        >
          {lang === 'en' ? service.nameBn : service.name}
        </p>

        {/* Short Summary Description */}
        <p
          className={`text-[10px] sm:text-xs md:text-sm leading-relaxed mb-2.5 sm:mb-4 line-clamp-2 font-medium ${
            theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {lang === 'en' ? service.shortDesc : service.shortDescBn}
        </p>

        {/* Deliverables Checklist - compact 2 items on mobile, 3 on tablet/desktop */}
        <div className="space-y-1 sm:space-y-2 mb-3 sm:mb-5 mt-auto">
          {deliverables.slice(0, 3).map((item, idx) => (
            <div
              key={idx}
              className={`flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs ${
                idx === 2 ? 'hidden sm:flex' : 'flex'
              }`}
            >
              <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-400 shrink-0" />
              <span
                className={`truncate font-semibold ${
                  theme === 'dark' ? 'text-slate-200' : 'text-slate-700'
                }`}
              >
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing & CTA Bottom Actions */}
      <div
        className={`relative z-10 pt-2.5 sm:pt-4 border-t space-y-2 sm:space-y-3.5 ${
          theme === 'dark' ? 'border-slate-800/90' : 'border-slate-200'
        }`}
      >
        {/* Pricing Info */}
        <div className="flex items-baseline justify-between gap-1">
          <div className="min-w-0">
            <span
              className={`text-[8px] sm:text-[10px] uppercase tracking-wider font-bold block mb-0.5 truncate ${
                theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              {service.startingPrice !== null ? t.catalogSection.startingFrom : 'Agency Pricing'}
            </span>
            <div className="flex items-baseline gap-1">
              {service.startingPrice !== null ? (
                <>
                  <span className="text-base sm:text-2xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400">
                    ${service.startingPrice}
                  </span>
                  <span
                    className={`text-[9px] sm:text-xs font-bold ${
                      theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    USD
                  </span>
                </>
              ) : (
                <span className="text-[11px] sm:text-sm md:text-base font-extrabold text-amber-400 flex items-center gap-1 truncate">
                  <Zap className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                  <span className="truncate">{t.catalogSection.contactForPrice}</span>
                </span>
              )}
            </div>
          </div>

          <span
            className={`hidden xs:inline-block text-[9px] sm:text-[11px] font-semibold px-1.5 sm:px-2 py-0.5 rounded-md border shrink-0 ${
              theme === 'dark'
                ? 'bg-slate-800/80 text-slate-300 border-slate-700'
                : 'bg-slate-100 text-slate-700 border-slate-200'
            }`}
          >
            {lang === 'en' ? 'Setup' : 'সেটআপ'}
          </span>
        </div>

        {/* High-Contrast Interactive CTA Buttons: Stacked on narrow mobile, side-by-side on sm+ */}
        <div className="grid grid-cols-1 xs:grid-cols-2 gap-1.5 sm:gap-2.5">
          {/* View Details Button */}
          <motion.button
            whileHover={{ scale: 1.025 }}
            whileTap={{ scale: 0.975 }}
            type="button"
            onClick={() => onOpenDetails(service)}
            className={`group/btn w-full min-h-[36px] sm:min-h-[42px] py-1.5 sm:py-2.5 px-2 sm:px-3 rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-extrabold border flex items-center justify-center gap-1 sm:gap-1.5 transition-all duration-200 cursor-pointer overflow-hidden relative ${
              theme === 'dark'
                ? 'border-cyan-500/40 bg-gradient-to-r from-slate-900 to-slate-800/90 hover:from-cyan-950/80 hover:to-slate-800 text-cyan-200 hover:text-white hover:border-cyan-400 hover:shadow-md hover:shadow-cyan-500/15'
                : 'border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-900 hover:border-cyan-600 hover:text-cyan-950 hover:shadow-sm'
            }`}
          >
            <span className="truncate transition-transform duration-200 group-hover/btn:-translate-x-0.5">
              {t.catalogSection.viewDetails}
            </span>
            <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 opacity-80 transition-all duration-200 group-hover/btn:translate-x-1 group-hover/btn:opacity-100 shrink-0 text-cyan-400" />
          </motion.button>

          {/* WhatsApp Direct Connect Button */}
          <motion.a
            whileHover={{ scale: 1.025 }}
            whileTap={{ scale: 0.975 }}
            href={whatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[36px] sm:min-h-[42px] py-1.5 sm:py-2.5 px-2 sm:px-3 rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-black text-white bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:from-[#20bd5a] hover:to-[#0f7a6d] shadow-xs sm:shadow-md shadow-[#25D366]/20 hover:shadow-lg hover:shadow-[#25D366]/35 flex items-center justify-center gap-1 sm:gap-1.5 transition-all duration-200 cursor-pointer"
          >
            <WhatsAppIcon className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
            <span className="truncate">{t.catalogSection.quickWhatsApp}</span>
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
};
