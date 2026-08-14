import React from 'react';
import { motion } from 'motion/react';
import { Language, Theme } from '../types';
import { translations } from '../data/translations';
import {
  Layers,
  Sparkles,
  Activity,
  DollarSign,
  MessageCircle,
  MapPin,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';

interface WhyChooseUsProps {
  lang: Language;
  theme: Theme;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ lang, theme }) => {
  const t = translations[lang];

  const points = [
    {
      icon: Layers,
      title: t.whyUs.point1Title,
      desc: t.whyUs.point1Desc,
      gradient: 'from-cyan-400 to-blue-500',
    },
    {
      icon: Sparkles,
      title: t.whyUs.point2Title,
      desc: t.whyUs.point2Desc,
      gradient: 'from-pink-400 to-rose-500',
    },
    {
      icon: Activity,
      title: t.whyUs.point3Title,
      desc: t.whyUs.point3Desc,
      gradient: 'from-indigo-400 to-purple-500',
    },
    {
      icon: DollarSign,
      title: t.whyUs.point4Title,
      desc: t.whyUs.point4Desc,
      gradient: 'from-emerald-400 to-teal-500',
    },
    {
      icon: MessageCircle,
      title: t.whyUs.point5Title,
      desc: t.whyUs.point5Desc,
      gradient: 'from-teal-400 to-cyan-500',
    },
    {
      icon: MapPin,
      title: t.whyUs.point6Title,
      desc: t.whyUs.point6Desc,
      gradient: 'from-amber-400 to-orange-500',
    },
  ];

  return (
    <section id="why-us" className="py-16 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.4 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div
            className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold border mb-3 ${
              theme === 'dark'
                ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40'
                : 'bg-cyan-100 text-cyan-900 border-cyan-300'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{t.whyUs.badge}</span>
          </div>
          <h2
            className={`text-2xl sm:text-4xl font-black tracking-tight mb-3 ${
              theme === 'dark' ? 'text-white' : 'text-slate-950'
            }`}
          >
            {t.whyUs.title}
          </h2>
          <p
            className={`text-sm sm:text-base font-medium ${
              theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            {t.whyUs.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {points.map((pt, idx) => {
            const Icon = pt.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className={`p-6 rounded-3xl border transition-all duration-300 ${
                  theme === 'dark'
                    ? 'bg-[#0B1120] border-slate-700/90 hover:border-cyan-400/80 shadow-xl shadow-black/40 hover:shadow-cyan-500/10'
                    : 'bg-white border-slate-200 hover:border-cyan-500 hover:shadow-xl hover:shadow-cyan-500/10 shadow-slate-200'
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br ${pt.gradient} text-slate-950 font-black mb-4 shadow-md transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3
                  className={`text-base sm:text-lg font-black tracking-tight mb-2 ${
                    theme === 'dark' ? 'text-white' : 'text-slate-950'
                  }`}
                >
                  {pt.title}
                </h3>
                <p
                  className={`text-xs sm:text-sm leading-relaxed font-medium ${
                    theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {pt.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
