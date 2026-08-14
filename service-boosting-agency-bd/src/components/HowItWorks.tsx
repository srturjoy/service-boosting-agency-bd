import React from 'react';
import { motion } from 'motion/react';
import { Language, Theme } from '../types';
import { translations } from '../data/translations';
import { MessageSquare, FileSearch, Sparkles, Rocket, ArrowRight } from 'lucide-react';

interface HowItWorksProps {
  lang: Language;
  theme: Theme;
  onOpenInquiry: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ lang, theme, onOpenInquiry }) => {
  const t = translations[lang];

  const steps = [
    {
      number: '01',
      icon: MessageSquare,
      title: t.howItWorks.step1Title,
      desc: t.howItWorks.step1Desc,
      gradient: 'from-cyan-400 to-blue-500',
    },
    {
      number: '02',
      icon: FileSearch,
      title: t.howItWorks.step2Title,
      desc: t.howItWorks.step2Desc,
      gradient: 'from-blue-400 to-indigo-500',
    },
    {
      number: '03',
      icon: Sparkles,
      title: t.howItWorks.step3Title,
      desc: t.howItWorks.step3Desc,
      gradient: 'from-indigo-400 to-purple-500',
    },
    {
      number: '04',
      icon: Rocket,
      title: t.howItWorks.step4Title,
      desc: t.howItWorks.step4Desc,
      gradient: 'from-emerald-400 to-teal-500',
    },
  ];

  return (
    <section id="how-it-works" className="py-16 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.4 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div
            className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold border mb-3 ${
              theme === 'dark'
                ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40'
                : 'bg-cyan-100 text-cyan-900 border-cyan-300'
            }`}
          >
            <span>{t.howItWorks.badge}</span>
          </div>
          <h2
            className={`text-2xl sm:text-4xl font-black tracking-tight mb-3 ${
              theme === 'dark' ? 'text-white' : 'text-slate-950'
            }`}
          >
            {t.howItWorks.title}
          </h2>
          <p
            className={`text-sm sm:text-base font-medium ${
              theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            {t.howItWorks.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className={`relative p-6 rounded-3xl border transition-all duration-300 ${
                  theme === 'dark'
                    ? 'bg-[#0B1120] border-slate-700/90 hover:border-cyan-400/80 shadow-xl shadow-black/40 hover:shadow-cyan-500/10'
                    : 'bg-white border-slate-200 hover:border-cyan-500 hover:shadow-xl hover:shadow-cyan-500/10 shadow-slate-200'
                }`}
              >
                {/* Step Number Pill */}
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br ${step.gradient} text-slate-950 font-black shadow-md transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <span
                    className={`text-2xl font-black ${
                      theme === 'dark' ? 'text-cyan-400/40' : 'text-cyan-600/30'
                    }`}
                  >
                    {step.number}
                  </span>
                </div>

                <h3
                  className={`text-base sm:text-lg font-black tracking-tight mb-2 ${
                    theme === 'dark' ? 'text-white' : 'text-slate-950'
                  }`}
                >
                  {step.title}
                </h3>
                <p
                  className={`text-xs sm:text-sm leading-relaxed font-medium ${
                    theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {step.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Action button with micro-animation */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: 0.3 }}
          className="mt-10 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={onOpenInquiry}
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl text-xs sm:text-sm font-black text-slate-950 bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 hover:brightness-110 shadow-lg shadow-cyan-500/25 transition-all cursor-pointer"
          >
            <span>{lang === 'en' ? 'Start Your Project Now' : 'এখনই আপনার প্রজেক্ট শুরু করুন'}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};
