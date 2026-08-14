import React from 'react';
import { motion } from 'motion/react';
import { ServiceCategory, Language, Theme } from '../types';
import { categories } from '../data/categories';
import { translations } from '../data/translations';
import {
  Share2,
  Youtube,
  Search,
  Video,
  LayoutGrid,
  Activity,
  Palette,
  TrendingUp,
  Layers,
  ArrowRight,
  Sparkles,
  Zap,
} from 'lucide-react';

interface CategoryFilterProps {
  selectedCategory: string | 'all';
  onSelectCategory: (categoryId: string | 'all') => void;
  lang: Language;
  theme: Theme;
}

const iconMap: Record<string, React.ElementType> = {
  Share2,
  Youtube,
  Search,
  Video,
  LayoutGrid,
  Activity,
  Palette,
  TrendingUp,
};

// Distinct colorful category styling configurations matching Boosting Agency brand
const categoryStyleMap: Record<
  string,
  {
    gradient: string;
    iconBgDark: string;
    iconBgLight: string;
    borderDark: string;
    borderLight: string;
    badgeDark: string;
    badgeLight: string;
  }
> = {
  'facebook-instagram': {
    gradient: 'from-blue-600 to-cyan-400',
    iconBgDark: 'bg-blue-500/20 text-blue-300 border-blue-500/40',
    iconBgLight: 'bg-blue-100 text-blue-900 border-blue-300',
    borderDark: 'hover:border-blue-400/80 hover:shadow-blue-500/20',
    borderLight: 'hover:border-blue-500 hover:shadow-blue-500/15',
    badgeDark: 'bg-blue-950/80 text-blue-200 border-blue-500/30',
    badgeLight: 'bg-blue-50 text-blue-950 border-blue-200 font-bold',
  },
  youtube: {
    gradient: 'from-red-600 to-amber-500',
    iconBgDark: 'bg-red-500/20 text-red-300 border-red-500/40',
    iconBgLight: 'bg-red-100 text-red-900 border-red-300',
    borderDark: 'hover:border-red-400/80 hover:shadow-red-500/20',
    borderLight: 'hover:border-red-500 hover:shadow-red-500/15',
    badgeDark: 'bg-red-950/80 text-red-200 border-red-500/30',
    badgeLight: 'bg-red-50 text-red-950 border-red-200 font-bold',
  },
  google: {
    gradient: 'from-emerald-500 to-teal-400',
    iconBgDark: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    iconBgLight: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    borderDark: 'hover:border-emerald-400/80 hover:shadow-emerald-500/20',
    borderLight: 'hover:border-emerald-500 hover:shadow-emerald-500/15',
    badgeDark: 'bg-emerald-950/80 text-emerald-200 border-emerald-500/30',
    badgeLight: 'bg-emerald-50 text-emerald-950 border-emerald-200 font-bold',
  },
  tiktok: {
    gradient: 'from-pink-500 to-purple-600',
    iconBgDark: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
    iconBgLight: 'bg-purple-100 text-purple-900 border-purple-300',
    borderDark: 'hover:border-purple-400/80 hover:shadow-purple-500/20',
    borderLight: 'hover:border-purple-500 hover:shadow-purple-500/15',
    badgeDark: 'bg-purple-950/80 text-purple-200 border-purple-500/30',
    badgeLight: 'bg-purple-50 text-purple-950 border-purple-200 font-bold',
  },
  'page-setup': {
    gradient: 'from-cyan-500 to-blue-600',
    iconBgDark: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
    iconBgLight: 'bg-cyan-100 text-cyan-900 border-cyan-300',
    borderDark: 'hover:border-cyan-400/80 hover:shadow-cyan-500/20',
    borderLight: 'hover:border-cyan-500 hover:shadow-cyan-500/15',
    badgeDark: 'bg-cyan-950/80 text-cyan-200 border-cyan-500/30',
    badgeLight: 'bg-cyan-50 text-cyan-950 border-cyan-200 font-bold',
  },
  tracking: {
    gradient: 'from-indigo-500 to-cyan-400',
    iconBgDark: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40',
    iconBgLight: 'bg-indigo-100 text-indigo-900 border-indigo-300',
    borderDark: 'hover:border-indigo-400/80 hover:shadow-indigo-500/20',
    borderLight: 'hover:border-indigo-500 hover:shadow-indigo-500/15',
    badgeDark: 'bg-indigo-950/80 text-indigo-200 border-indigo-500/30',
    badgeLight: 'bg-indigo-50 text-indigo-950 border-indigo-200 font-bold',
  },
  creative: {
    gradient: 'from-amber-400 to-pink-500',
    iconBgDark: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    iconBgLight: 'bg-amber-100 text-amber-900 border-amber-300',
    borderDark: 'hover:border-amber-400/80 hover:shadow-amber-500/20',
    borderLight: 'hover:border-amber-500 hover:shadow-amber-500/15',
    badgeDark: 'bg-amber-950/80 text-amber-200 border-amber-500/30',
    badgeLight: 'bg-amber-50 text-amber-950 border-amber-200 font-bold',
  },
  'digital-other': {
    gradient: 'from-emerald-400 to-cyan-500',
    iconBgDark: 'bg-teal-500/20 text-teal-300 border-teal-500/40',
    iconBgLight: 'bg-teal-100 text-teal-900 border-teal-300',
    borderDark: 'hover:border-teal-400/80 hover:shadow-teal-500/20',
    borderLight: 'hover:border-teal-500 hover:shadow-teal-500/15',
    badgeDark: 'bg-teal-950/80 text-teal-200 border-teal-500/30',
    badgeLight: 'bg-teal-50 text-teal-950 border-teal-200 font-bold',
  },
};

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  selectedCategory,
  onSelectCategory,
  lang,
  theme,
}) => {
  const t = translations[lang];

  return (
    <section id="categories" className="py-10 sm:py-16 relative">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.4 }}
          className="text-center max-w-3xl mx-auto mb-6 sm:mb-10"
        >
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold border mb-2 sm:mb-3 ${
              theme === 'dark'
                ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30'
                : 'bg-cyan-100 text-cyan-900 border-cyan-300'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>{lang === 'en' ? 'Core Capabilities & Platforms' : 'প্রধান ক্যাটাগরি ও প্ল্যাটফর্ম'}</span>
          </div>
          <h2
            className={`text-xl sm:text-3xl md:text-4xl font-extrabold tracking-tight mb-2 sm:mb-3 ${
              theme === 'dark' ? 'text-white' : 'text-slate-950'
            }`}
          >
            {t.categoriesSection.title}
          </h2>
          <p
            className={`text-xs sm:text-sm md:text-base font-medium ${
              theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            {t.categoriesSection.subtitle}
          </p>
        </motion.div>

        {/* Categories Grid - 2 columns on mobile, 3 on lg, 4 on xl */}
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-4">
          {/* All Categories Pill Card */}
          <motion.button
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.35 }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            whileTap={{ scale: 0.98 }}
            type="button"
            onClick={() => onSelectCategory('all')}
            className={`group p-3 sm:p-5 rounded-2xl sm:rounded-3xl border text-left transition-all duration-300 relative overflow-hidden cursor-pointer flex flex-col justify-between ${
              selectedCategory === 'all'
                ? theme === 'dark'
                  ? 'border-cyan-400 bg-gradient-to-br from-cyan-950/80 via-[#0B1120] to-blue-950/80 shadow-xl shadow-cyan-500/25 ring-2 ring-cyan-400/50'
                  : 'border-cyan-500 bg-gradient-to-br from-cyan-50 via-teal-50/50 to-white shadow-xl shadow-cyan-500/20 ring-2 ring-cyan-500'
                : theme === 'dark'
                ? 'bg-[#0B1120] border-slate-700/80 hover:border-cyan-500/60 hover:shadow-lg shadow-black/30'
                : 'bg-white border-slate-200 hover:border-cyan-400 hover:shadow-lg'
            }`}
          >
            <div>
              <div className="flex items-start justify-between mb-2.5 sm:mb-3.5">
                <div
                  className={`w-8 h-8 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl flex items-center justify-center border transition-transform duration-200 group-hover:scale-110 ${
                    selectedCategory === 'all'
                      ? 'bg-gradient-to-br from-cyan-400 via-teal-300 to-emerald-400 text-slate-950 border-cyan-300 shadow-md'
                      : theme === 'dark'
                      ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30'
                      : 'bg-cyan-100 text-cyan-900 border-cyan-200'
                  }`}
                >
                  <Layers className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <span
                  className={`text-[10px] sm:text-xs font-black px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full border ${
                    selectedCategory === 'all'
                      ? theme === 'dark'
                        ? 'bg-cyan-400/20 text-cyan-200 border-cyan-400/40'
                        : 'bg-cyan-200 text-cyan-900 border-cyan-300'
                      : theme === 'dark'
                      ? 'bg-slate-800 text-slate-300 border-slate-700'
                      : 'bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  100+ Total
                </span>
              </div>

              <h3
                className={`text-xs sm:text-base font-extrabold mb-1 sm:mb-1.5 transition-colors line-clamp-1 ${
                  selectedCategory === 'all'
                    ? theme === 'dark'
                      ? 'text-cyan-300'
                      : 'text-cyan-900'
                    : theme === 'dark'
                    ? 'text-white group-hover:text-cyan-300'
                    : 'text-slate-950 group-hover:text-cyan-700'
                }`}
              >
                {t.categoriesSection.allServices}
              </h3>
              <p
                className={`text-[10px] sm:text-xs line-clamp-2 mb-2 sm:mb-3 font-medium ${
                  theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {t.categoriesSection.allServicesDesc}
              </p>
            </div>

            <div className="flex items-center gap-1 text-[11px] sm:text-xs font-extrabold text-cyan-500 group-hover:translate-x-1 transition-transform mt-auto">
              <span>{lang === 'en' ? 'Browse All' : 'সবগুলো দেখুন'}</span>
              <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </div>
          </motion.button>

          {/* Individual Category Cards */}
          {categories.map((cat, idx) => {
            const IconComponent = iconMap[cat.icon] || LayoutGrid;
            const isSelected = selectedCategory === cat.id;
            const style = categoryStyleMap[cat.id] || categoryStyleMap['facebook-instagram'];

            return (
              <motion.button
                key={cat.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`group p-3 sm:p-5 rounded-2xl sm:rounded-3xl border text-left transition-all duration-300 relative overflow-hidden cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? theme === 'dark'
                      ? 'border-cyan-400 bg-gradient-to-br from-cyan-950/90 via-[#0B1120] to-slate-900 shadow-xl shadow-cyan-500/25 ring-2 ring-cyan-400/50'
                      : 'border-cyan-500 bg-gradient-to-br from-cyan-50 via-teal-50/40 to-white shadow-xl shadow-cyan-500/20 ring-2 ring-cyan-500'
                    : theme === 'dark'
                    ? `bg-[#0B1120] border-slate-700/80 ${style.borderDark} shadow-lg shadow-black/30`
                    : `bg-white border-slate-200 ${style.borderLight} shadow-sm`
                }`}
              >
                {/* Decorative Top subtle accent bar */}
                <div
                  className={`absolute top-0 left-0 right-0 h-0.5 sm:h-1 bg-gradient-to-r ${style.gradient} opacity-80`}
                />

                <div>
                  <div className="flex items-start justify-between mb-2.5 sm:mb-3.5">
                    <div
                      className={`w-8 h-8 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl flex items-center justify-center border transition-all duration-200 group-hover:scale-110 ${
                        isSelected
                          ? `bg-gradient-to-r ${style.gradient} text-white shadow-md border-transparent`
                          : theme === 'dark'
                          ? style.iconBgDark
                          : style.iconBgLight
                      }`}
                    >
                      <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <span
                      className={`text-[10px] sm:text-xs font-black px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full border ${
                        theme === 'dark' ? style.badgeDark : style.badgeLight
                      }`}
                    >
                      {cat.serviceCount} <span className="hidden xs:inline">{lang === 'en' ? 'Services' : 'সার্ভিস'}</span>
                    </span>
                  </div>

                  <h3
                    className={`text-xs sm:text-base font-extrabold mb-1 sm:mb-1.5 transition-colors line-clamp-1 ${
                      isSelected
                        ? theme === 'dark'
                          ? 'text-cyan-300'
                          : 'text-cyan-900'
                        : theme === 'dark'
                        ? 'text-white group-hover:text-cyan-300'
                        : 'text-slate-950 group-hover:text-cyan-700'
                    }`}
                  >
                    {lang === 'en' ? cat.name : cat.nameBn}
                  </h3>
                  <p
                    className={`text-[10px] sm:text-xs line-clamp-2 mb-2 sm:mb-3 font-medium leading-relaxed ${
                      theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {lang === 'en' ? cat.shortDescription : cat.shortDescriptionBn}
                  </p>
                </div>

                <div className="flex items-center gap-1 text-[11px] sm:text-xs font-extrabold text-cyan-500 group-hover:translate-x-1 transition-transform mt-auto">
                  <span>{lang === 'en' ? 'Explore Services' : 'সার্ভিস দেখুন'}</span>
                  <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
