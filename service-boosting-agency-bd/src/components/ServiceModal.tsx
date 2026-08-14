import React from 'react';
import { motion } from 'motion/react';
import { Service, Language, Theme } from '../types';
import { translations } from '../data/translations';
import { getWhatsAppUrlForService } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';
import { ServiceIcon } from './ServiceIcon';
import {
  X,
  CheckCircle2,
  Users,
  Layers,
  ArrowRight,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  Send,
  Zap,
} from 'lucide-react';

interface ServiceModalProps {
  service: Service | null;
  onClose: () => void;
  lang: Language;
  theme: Theme;
  onSelectService: (service: Service) => void;
  onRequestQuote: (service: Service) => void;
  onViewFullPage?: (service: Service) => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({
  service,
  onClose,
  lang,
  theme,
  onSelectService,
  onRequestQuote,
  onViewFullPage,
}) => {
  // Lock body scroll and handle Escape key while modal is open
  React.useEffect(() => {
    if (!service) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [service, onClose]);

  if (!service) return null;

  const t = translations[lang];
  const whatsAppUrl = getWhatsAppUrlForService(service, lang);

  const deliverables =
    lang === 'en' || !service.deliverablesBn ? service.deliverables : service.deliverablesBn;
  const targetAudience =
    lang === 'en' || !service.targetAudienceBn
      ? service.targetAudience
      : service.targetAudienceBn;
  const processSteps =
    lang === 'en' || !service.processStepsBn ? service.processSteps : service.processStepsBn;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 20 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-3xl rounded-2xl sm:rounded-3xl border shadow-2xl overflow-hidden my-8 ${
          theme === 'dark'
            ? 'bg-[#0b1120] border-slate-700/80 text-slate-100'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        {/* Modal Header with vibrant gradient accents */}
        <div
          className={`relative p-5 sm:p-8 border-b ${
            theme === 'dark'
              ? 'border-slate-800 bg-gradient-to-r from-cyan-500/15 via-slate-900/80 to-blue-500/15'
              : 'border-slate-200 bg-gradient-to-r from-cyan-50 via-white to-blue-50'
          }`}
        >
          {/* Prominent Cross (X) Button */}
          <motion.button
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            type="button"
            onClick={onClose}
            aria-label={t.serviceModal.close || 'Close modal'}
            title={t.serviceModal.close || 'Close modal'}
            className={`absolute top-4 right-4 sm:top-5 sm:right-5 w-10 h-10 sm:w-11 sm:h-11 rounded-full border flex items-center justify-center shadow-lg transition-all cursor-pointer z-10 ${
              theme === 'dark'
                ? 'border-slate-600 bg-slate-800/90 text-slate-100 hover:text-white hover:bg-slate-700 hover:border-cyan-400'
                : 'border-slate-300 bg-white/95 text-slate-800 hover:text-black hover:bg-slate-100 hover:border-slate-400 shadow-slate-300'
            }`}
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5]" />
          </motion.button>

          {/* Badges & Icons */}
          <div className="flex flex-wrap items-center gap-2.5 mb-3 pr-12">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center border shadow-xs ${
                theme === 'dark'
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                  : 'bg-cyan-100 text-cyan-900 border-cyan-200'
              }`}
            >
              <ServiceIcon
                platform={service.platform}
                category={service.categoryId}
                slug={service.slug}
                className="w-5 h-5"
              />
            </div>

            <span
              className={`text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full border ${
                theme === 'dark'
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                  : 'bg-cyan-100 text-cyan-900 border-cyan-300'
              }`}
            >
              {service.platform.toUpperCase()}
            </span>
            {service.badge && (
              <span className="text-xs font-black px-3 py-1 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 shadow-sm flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{lang === 'en' ? service.badge : service.badgeBn || service.badge}</span>
              </span>
            )}
          </div>

          <h2
            className={`text-2xl sm:text-3xl font-black tracking-tight mb-1 ${
              theme === 'dark' ? 'text-white' : 'text-slate-950'
            }`}
          >
            {service.name}
          </h2>
          <p
            className={`text-sm font-semibold ${
              theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            {service.nameBn}
          </p>

          {/* Pricing Highlight */}
          <div
            className={`mt-4 inline-flex items-baseline gap-2 px-4 py-2 rounded-xl border ${
              theme === 'dark'
                ? 'border-cyan-500/40 bg-cyan-950/40'
                : 'border-cyan-200 bg-cyan-50'
            }`}
          >
            <span
              className={`text-xs uppercase tracking-wider font-bold ${
                theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {service.startingPrice !== null ? t.serviceModal.startingPrice : ''}
            </span>
            {service.startingPrice !== null ? (
              <div className="flex items-baseline gap-1">
                <span className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400">
                  ${service.startingPrice}
                </span>
                <span
                  className={`text-xs font-bold ${
                    theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  USD
                </span>
              </div>
            ) : (
              <span className="text-sm font-bold text-amber-400">
                {t.serviceModal.customQuote}
              </span>
            )}
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-5 sm:p-8 space-y-6 max-h-[60vh] overflow-y-auto">
          {/* Detailed Overview */}
          <div>
            <h3
              className={`text-sm uppercase tracking-wider font-bold mb-2 ${
                theme === 'dark' ? 'text-cyan-400' : 'text-cyan-700'
              }`}
            >
              {t.serviceModal.description}
            </h3>
            <p
              className={`text-sm sm:text-base leading-relaxed ${
                theme === 'dark' ? 'text-slate-200' : 'text-slate-700'
              }`}
            >
              {lang === 'en' ? service.fullDesc : service.fullDescBn}
            </p>
          </div>

          {/* Deliverables */}
          {deliverables && deliverables.length > 0 && (
            <div>
              <h3
                className={`text-sm uppercase tracking-wider font-bold mb-3 flex items-center gap-1.5 ${
                  theme === 'dark' ? 'text-cyan-400' : 'text-cyan-700'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>{t.serviceModal.deliverables}</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {deliverables.map((item, idx) => (
                  <div
                    key={idx}
                    className={`flex items-start gap-2.5 p-3 rounded-xl border text-xs sm:text-sm ${
                      theme === 'dark'
                        ? 'bg-slate-900/60 border-slate-800 text-slate-200'
                        : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Target Audience */}
          {targetAudience && targetAudience.length > 0 && (
            <div>
              <h3
                className={`text-sm uppercase tracking-wider font-bold mb-3 flex items-center gap-1.5 ${
                  theme === 'dark' ? 'text-cyan-400' : 'text-cyan-700'
                }`}
              >
                <Users className="w-4 h-4 text-cyan-400" />
                <span>{t.serviceModal.targetAudience}</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {targetAudience.map((aud, idx) => (
                  <span
                    key={idx}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                      theme === 'dark'
                        ? 'bg-slate-900 border-slate-700 text-slate-200'
                        : 'bg-slate-100 border-slate-200 text-slate-700'
                    }`}
                  >
                    {aud}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Process Workflow Steps */}
          {processSteps && processSteps.length > 0 && (
            <div>
              <h3
                className={`text-sm uppercase tracking-wider font-bold mb-3 flex items-center gap-1.5 ${
                  theme === 'dark' ? 'text-cyan-400' : 'text-cyan-700'
                }`}
              >
                <Layers className="w-4 h-4 text-cyan-400" />
                <span>{t.serviceModal.processSteps}</span>
              </h3>
              <div className="space-y-2">
                {processSteps.map((step, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center gap-3 p-3 rounded-xl border text-xs sm:text-sm ${
                      theme === 'dark'
                        ? 'bg-slate-900/40 border-slate-800 text-slate-200'
                        : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}
                  >
                    <span className="w-6 h-6 rounded-full bg-cyan-400/20 text-cyan-400 border border-cyan-400/40 flex items-center justify-center font-bold text-xs shrink-0">
                      {idx + 1}
                    </span>
                    <span className="font-medium">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Bottom Actions Bar */}
        <div
          className={`p-4 sm:p-6 border-t flex flex-col sm:flex-row items-center justify-between gap-3 ${
            theme === 'dark'
              ? 'border-slate-800 bg-slate-900/90'
              : 'border-slate-200 bg-slate-50'
          }`}
        >
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            {/* Close button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={onClose}
              className={`px-4 py-3 rounded-xl text-xs sm:text-sm font-bold border transition-all flex items-center justify-center gap-2 cursor-pointer ${
                theme === 'dark'
                  ? 'border-slate-700 bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 hover:border-slate-600'
                  : 'border-slate-300 bg-white text-slate-700 hover:text-black hover:bg-slate-100 shadow-sm'
              }`}
            >
              <X className="w-4 h-4" />
              <span>{t.serviceModal.close || (lang === 'en' ? 'Close' : 'বন্ধ করুন')}</span>
            </motion.button>

            {/* Dedicated SEO Page Link */}
            {onViewFullPage && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() => {
                  onClose();
                  onViewFullPage(service);
                }}
                className={`px-4 py-3 rounded-xl text-xs sm:text-sm font-bold border transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  theme === 'dark'
                    ? 'border-cyan-500/40 bg-cyan-950/30 text-cyan-300 hover:bg-cyan-900/40'
                    : 'border-cyan-300 bg-cyan-50 text-cyan-900 hover:bg-cyan-100'
                }`}
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>{lang === 'en' ? 'Full Page View' : 'পূর্ণাঙ্গ পেজ দেখুন'}</span>
              </motion.button>
            )}
          </div>

          <div className="w-full sm:w-auto flex flex-col sm:flex-row items-center gap-2.5 sm:gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() => {
                onClose();
                onRequestQuote(service);
              }}
              className={`w-full sm:w-auto px-5 py-3 rounded-xl text-xs sm:text-sm font-bold border flex items-center justify-center gap-2 cursor-pointer transition-all ${
                theme === 'dark'
                  ? 'border-cyan-500/50 bg-cyan-950/40 hover:bg-cyan-900/50 text-cyan-300'
                  : 'border-cyan-300 bg-cyan-50 hover:bg-cyan-100 text-cyan-900'
              }`}
            >
              <Send className="w-4 h-4" />
              <span>{t.serviceModal.requestQuote}</span>
            </motion.button>

            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3 rounded-xl text-xs sm:text-sm font-black text-white bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:from-[#20bd5a] hover:to-[#0f7a6d] shadow-lg shadow-[#25D366]/25 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>{t.serviceModal.orderOnWhatsApp}</span>
            </motion.a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
