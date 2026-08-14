import React, { useState } from 'react';
import { Language, Theme } from '../types';
import { translations } from '../data/translations';
import {
  MAIN_WEBSITE_URL,
  getGeneralWhatsAppUrl,
} from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';
import { HeroBubbles } from './HeroBubbles';
import { HeroMarketingTypewriter } from './HeroMarketingTypewriter';
import {
  ArrowRight,
  ExternalLink,
  Search,
  X,
} from 'lucide-react';

interface HeroProps {
  lang: Language;
  theme: Theme;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSearchSubmit: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  lang,
  theme,
  searchQuery,
  setSearchQuery,
  onSearchSubmit,
}) => {
  const t = translations[lang];
  const [localSearch, setLocalSearch] = useState(searchQuery);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearch);
    onSearchSubmit();
  };

  const handleQuickTag = (tag: string) => {
    setLocalSearch(tag);
    setSearchQuery(tag);
    onSearchSubmit();
  };

  const handleClearSearch = () => {
    setLocalSearch('');
    setSearchQuery('');
  };

  return (
    <section id="hero" className="relative pt-24 pb-12 sm:pt-32 sm:pb-16 md:pt-44 md:pb-24 overflow-hidden">
      {/* Subtle Floating Gradient Bubble & Particle System */}
      <HeroBubbles theme={theme} />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Top Pill Badge */}
          <div
            className={`inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-extrabold border mb-4 sm:mb-6 shadow-xs ${
              theme === 'dark'
                ? 'border-cyan-500/30 bg-cyan-950/40 text-cyan-300'
                : 'border-cyan-300 bg-cyan-50 text-cyan-900'
            }`}
          >
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-cyan-400" />
            <span>{t.hero.badge}</span>
          </div>

          {/* Main Hero Headline */}
          <div className="mb-2">
            <h1 className="text-2xl xs:text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.15] sm:leading-[1.12]">
              <span
                className={`block ${
                  theme === 'dark' ? 'text-white' : 'text-slate-950'
                }`}
              >
                {t.hero.titleLine1}
              </span>
              <span className="inline-block bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
                {t.hero.titleLine2}
              </span>
            </h1>
          </div>

          {/* Dynamic Marketing Specialization Typewriter */}
          <HeroMarketingTypewriter theme={theme} lang={lang} />

          {/* Subtitle */}
          <p
            className={`text-xs sm:text-lg md:text-xl font-normal leading-relaxed max-w-3xl mx-auto mb-6 sm:mb-8 px-2 sm:px-0 ${
              theme === 'dark' ? 'text-slate-200' : 'text-slate-700'
            }`}
          >
            {t.hero.subtitle}
          </p>

          {/* Live Search Bar */}
          <form
            onSubmit={handleSearchSubmit}
            className="max-w-2xl mx-auto mb-4 sm:mb-6 relative group"
          >
            <div
              className={`flex items-center rounded-xl sm:rounded-2xl p-1 sm:p-2 border transition-all duration-200 shadow-md sm:shadow-lg ${
                theme === 'dark'
                  ? 'bg-[#0B1120] border-slate-700 focus-within:border-cyan-400 focus-within:ring-2 focus-within:ring-cyan-500/20'
                  : 'bg-white border-slate-300 focus-within:border-cyan-600 focus-within:ring-2 focus-within:ring-cyan-500/20'
              }`}
            >
              <div className="pl-2.5 sm:pl-4 text-cyan-400">
                <Search
                  className={`w-4 h-4 sm:w-5 sm:h-5 ${
                    theme === 'dark' ? 'text-cyan-400' : 'text-cyan-600'
                  }`}
                />
              </div>
              <input
                id="hero-search-input"
                type="text"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder={t.hero.searchPlaceholder}
                className={`w-full px-2 sm:px-3 py-2 sm:py-2.5 text-xs sm:text-base font-semibold bg-transparent border-none outline-none focus:ring-0 ${
                  theme === 'dark'
                    ? 'text-white placeholder:text-slate-400'
                    : 'text-slate-900 placeholder:text-slate-500'
                }`}
              />

              {localSearch && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  aria-label="Clear search"
                  className="p-1 mr-1 text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>
              )}

              <button
                type="submit"
                className="shrink-0 px-3.5 sm:px-7 py-2 sm:py-3 rounded-lg sm:rounded-xl text-xs sm:text-sm font-black text-slate-950 bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 hover:brightness-110 transition-all cursor-pointer flex items-center gap-1.5"
              >
                <span>{lang === 'en' ? 'Search' : 'খুঁজুন'}</span>
                <ArrowRight className="w-3.5 h-3.5 hidden sm:inline-block" />
              </button>
            </div>

            {/* Popular Searches */}
            <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2 mt-2.5 sm:mt-3 text-xs">
              <span
                className={`font-bold uppercase tracking-wider mr-1 text-[10px] sm:text-xs ${
                  theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                {t.hero.popularTags}
              </span>
              {['Facebook Boosting', 'Pixel + CAPI', 'YouTube SEO', 'Google Ads', 'TikTok Ads', 'Shopify'].map(
                (tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => handleQuickTag(tag)}
                    className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-full border text-[10px] sm:text-xs transition-all font-semibold cursor-pointer ${
                      theme === 'dark'
                        ? 'border-slate-700 bg-slate-900 text-slate-200 hover:border-cyan-400 hover:text-cyan-300'
                        : 'border-slate-300 bg-white text-slate-800 hover:border-cyan-600 hover:text-cyan-900 hover:bg-cyan-50'
                    }`}
                  >
                    {tag}
                  </button>
                )
              )}
            </div>
          </form>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 mt-6 sm:mt-8">
            {/* Primary: Explore Services */}
            <a
              id="hero-explore-btn"
              href="#services"
              className="inline-flex items-center justify-center gap-2 px-5 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-black text-slate-950 bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 hover:brightness-110 shadow-lg shadow-cyan-500/25 transition-all cursor-pointer min-w-[140px] sm:min-w-0"
            >
              <span>{t.hero.exploreServices}</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </a>

            {/* Secondary: Chat on WhatsApp */}
            <a
              id="hero-whatsapp-btn"
              href={getGeneralWhatsAppUrl(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-3 sm:py-4 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-bold border transition-all cursor-pointer min-w-[140px] sm:min-w-0 ${
                theme === 'dark'
                  ? 'border-[#25D366]/40 bg-[#25D366]/15 text-[#25D366] hover:bg-[#25D366]/25 hover:border-[#25D366]'
                  : 'border-[#25D366] bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
              }`}
            >
              <WhatsAppIcon className="w-4 h-4 sm:w-5 sm:h-5 text-[#25D366]" />
              <span>{t.hero.chatWhatsApp}</span>
            </a>

            {/* Third: Visit Main Website */}
            <a
              id="hero-main-site-btn"
              href={MAIN_WEBSITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 sm:py-4 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-bold border transition-all ${
                theme === 'dark'
                  ? 'border-slate-700 bg-slate-900 text-slate-200 hover:border-slate-500 hover:text-white'
                  : 'border-slate-300 bg-white text-slate-800 hover:border-slate-400 hover:bg-slate-50'
              }`}
            >
              <span>{t.hero.visitMainWebsite}</span>
              <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4 opacity-70" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
