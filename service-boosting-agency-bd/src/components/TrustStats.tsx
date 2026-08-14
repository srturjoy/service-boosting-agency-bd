import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Language, Theme } from '../types';
import { translations } from '../data/translations';
import {
  Layers,
  Sparkles,
  Activity,
  MapPin,
  CheckCircle2,
  Lock,
  Headphones,
  ShieldCheck,
} from 'lucide-react';

interface TrustStatsProps {
  lang: Language;
  theme: Theme;
}

export const TrustStats: React.FC<TrustStatsProps> = ({ lang, theme }) => {
  const t = translations[lang];
  const [hasAnimated, setHasAnimated] = useState(false);
  const [count, setCount] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          // Fast counter animation from 0 to 100
          let start = 0;
          const end = 100;
          const duration = 1200;
          const stepTime = 20;
          const totalSteps = duration / stepTime;
          const stepValue = end / totalSteps;

          const timer = setInterval(() => {
            start += stepValue;
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, stepTime);
        }
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const stats = [
    {
      icon: Layers,
      highlightNumber: `${count}+`,
      title: t.trustStats.servicesCount,
      desc: t.trustStats.servicesDesc,
      gradient: 'from-cyan-400 via-teal-300 to-blue-500',
    },
    {
      icon: Sparkles,
      highlightNumber: '8',
      title: t.trustStats.multiPlatform,
      desc: t.trustStats.multiPlatformDesc,
      gradient: 'from-emerald-400 via-teal-300 to-cyan-500',
    },
    {
      icon: Activity,
      highlightNumber: '100%',
      title: t.trustStats.technicalTracking,
      desc: t.trustStats.technicalTrackingDesc,
      gradient: 'from-blue-400 via-indigo-400 to-cyan-500',
    },
    {
      icon: Headphones,
      highlightNumber: '24/7',
      title: t.trustStats.bdSupport,
      desc: t.trustStats.bdSupportDesc,
      gradient: 'from-teal-400 via-emerald-400 to-lime-400',
    },
  ];

  return (
    <section ref={containerRef} className="relative py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
          className={`rounded-3xl p-6 sm:p-8 border shadow-xl backdrop-blur-md transition-all ${
            theme === 'dark'
              ? 'bg-gradient-to-b from-[#0B1120] to-[#070B14] border-slate-700/80 shadow-cyan-950/20'
              : 'bg-white border-slate-200 shadow-slate-200/80'
          }`}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                  whileHover={{ y: -3, scale: 1.01 }}
                  className={`flex items-start gap-4 p-3.5 rounded-2xl transition-all duration-300 group ${
                    theme === 'dark' ? 'hover:bg-cyan-500/10' : 'hover:bg-cyan-50/60'
                  }`}
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: [0, -6, 6, 0] }}
                    className={`shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br ${stat.gradient} text-slate-950 font-black shadow-lg shadow-cyan-500/20 transition-transform`}
                  >
                    <Icon className="w-6 h-6" />
                  </motion.div>
                  <div>
                    <div className="flex items-baseline gap-1.5 mb-1">
                      <span className="text-xl sm:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400">
                        {stat.highlightNumber}
                      </span>
                    </div>
                    <h3
                      className={`text-sm sm:text-base font-black tracking-tight mb-1 ${
                        theme === 'dark' ? 'text-white' : 'text-slate-950'
                      }`}
                    >
                      {stat.title}
                    </h3>
                    <p
                      className={`text-xs leading-relaxed font-medium ${
                        theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {stat.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
