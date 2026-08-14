import React, { useState, useMemo } from 'react';
import { Service, Language, Theme } from '../types';
import { allServices } from '../data/services';
import { categories } from '../data/categories';
import { translations } from '../data/translations';
import { ServiceCard } from './ServiceCard';
import { TypewriterHeading } from './TypewriterHeading';
import {
  Search,
  Filter,
  SlidersHorizontal,
  X,
  Layers,
  DollarSign,
  ArrowUpDown,
  Sparkles,
} from 'lucide-react';

interface ServiceCatalogProps {
  lang: Language;
  theme: Theme;
  selectedCategory: string | 'all';
  onSelectCategory: (category: string | 'all') => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onOpenDetails: (service: Service) => void;
}

export const ServiceCatalog: React.FC<ServiceCatalogProps> = ({
  lang,
  theme,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  setSearchQuery,
  onOpenDetails,
}) => {
  const t = translations[lang];
  const [priceFilter, setPriceFilter] = useState<'all' | 'under25' | '25to50' | '50plus' | 'contact'>('all');
  const [sortBy, setSortBy] = useState<'popular' | 'priceAsc' | 'priceDesc' | 'name'>('popular');

  const filteredServices = useMemo(() => {
    return allServices.filter((service) => {
      // Category filter
      if (selectedCategory !== 'all' && service.categoryId !== selectedCategory) {
        return false;
      }

      // Search Query filter
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = service.name.toLowerCase().includes(q);
        const matchesNameBn = service.nameBn.toLowerCase().includes(q);
        const matchesDesc = service.shortDesc.toLowerCase().includes(q);
        const matchesDescBn = service.shortDescBn.toLowerCase().includes(q);
        const matchesPlatform = service.platform.toLowerCase().includes(q);
        const matchesKeywords = service.keywords.some((kw) => kw.toLowerCase().includes(q));

        if (
          !matchesName &&
          !matchesNameBn &&
          !matchesDesc &&
          !matchesDescBn &&
          !matchesPlatform &&
          !matchesKeywords
        ) {
          return false;
        }
      }

      // Price filter
      if (priceFilter === 'under25') {
        if (service.startingPrice === null || service.startingPrice >= 25) return false;
      } else if (priceFilter === '25to50') {
        if (service.startingPrice === null || service.startingPrice < 25 || service.startingPrice > 50) {
          return false;
        }
      } else if (priceFilter === '50plus') {
        if (service.startingPrice === null || service.startingPrice < 50) return false;
      } else if (priceFilter === 'contact') {
        if (service.startingPrice !== null) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'popular') {
        if (a.popular && !b.popular) return -1;
        if (!a.popular && b.popular) return 1;
        return a.id - b.id;
      }
      if (sortBy === 'priceAsc') {
        const priceA = a.startingPrice === null ? 9999 : a.startingPrice;
        const priceB = b.startingPrice === null ? 9999 : b.startingPrice;
        return priceA - priceB;
      }
      if (sortBy === 'priceDesc') {
        const priceA = a.startingPrice === null ? -1 : a.startingPrice;
        const priceB = b.startingPrice === null ? -1 : b.startingPrice;
        return priceB - priceA;
      }
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      return 0;
    });
  }, [selectedCategory, searchQuery, priceFilter, sortBy]);

  const handleResetFilters = () => {
    onSelectCategory('all');
    setSearchQuery('');
    setPriceFilter('all');
    setSortBy('popular');
  };

  return (
    <section id="services" className="py-10 sm:py-16 scroll-mt-16 sm:scroll-mt-20">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 mb-6 sm:mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[11px] sm:text-xs font-semibold bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>100+ Transparent Solutions</span>
            </div>
            <TypewriterHeading
              text={t.catalogSection.title}
              speed={40}
              cursorColor={theme === 'dark' ? 'bg-cyan-400' : 'bg-cyan-600'}
              className={`text-xl sm:text-3xl md:text-4xl font-extrabold tracking-tight ${
                theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}
            />
            <p
              className={`text-xs sm:text-sm md:text-base mt-1 ${
                theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              {t.catalogSection.subtitle}
            </p>
          </div>

          <div className="self-start md:self-auto shrink-0 text-xs sm:text-sm font-semibold text-cyan-400 bg-cyan-950/40 border border-cyan-800/40 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-lg sm:rounded-xl">
            {filteredServices.length} {t.catalogSection.servicesFound}
          </div>
        </div>

        {/* Filter Toolbar Controls */}
        <div
          className={`p-3 sm:p-5 rounded-2xl border mb-6 sm:mb-8 shadow-sm ${
            theme === 'dark'
              ? 'bg-[#0B1120] border-slate-700/90 shadow-xl shadow-black/40'
              : 'bg-white border-slate-300 shadow-slate-200'
          }`}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
            {/* Search Input */}
            <div className="relative">
              <label
                className={`text-[11px] font-black uppercase tracking-wider block mb-1.5 ${
                  theme === 'dark' ? 'text-slate-200' : 'text-slate-700'
                }`}
              >
                {t.catalogSection.searchLabel}
              </label>
              <div className="relative flex items-center">
                <Search
                  className={`w-4 h-4 absolute left-3 pointer-events-none ${
                    theme === 'dark' ? 'text-cyan-400' : 'text-cyan-600'
                  }`}
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name, platform, keywords..."
                  className={`w-full pl-9 pr-8 py-2.5 text-xs sm:text-sm font-semibold rounded-xl border outline-none transition-colors ${
                    theme === 'dark'
                      ? 'bg-[#070E1E] border-slate-700 text-white placeholder:text-slate-400 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/40'
                      : 'bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-500 focus:border-cyan-600 focus:bg-white'
                  }`}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 text-slate-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Category Dropdown */}
            <div>
              <label
                className={`text-[11px] font-black uppercase tracking-wider block mb-1.5 ${
                  theme === 'dark' ? 'text-slate-200' : 'text-slate-700'
                }`}
              >
                {t.catalogSection.categoryLabel}
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => onSelectCategory(e.target.value)}
                className={`w-full px-3 py-2.5 text-xs sm:text-sm font-semibold rounded-xl border outline-none cursor-pointer transition-colors ${
                  theme === 'dark'
                    ? 'bg-[#070E1E] border-slate-700 text-white focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/40'
                    : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-cyan-600 focus:bg-white'
                }`}
              >
                <option value="all">{t.catalogSection.allCategories}</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {lang === 'en' ? cat.name : cat.nameBn} ({cat.serviceCount})
                  </option>
                ))}
              </select>
            </div>

            {/* Price Filter */}
            <div>
              <label
                className={`text-[11px] font-black uppercase tracking-wider block mb-1.5 ${
                  theme === 'dark' ? 'text-slate-200' : 'text-slate-700'
                }`}
              >
                {t.catalogSection.priceFilterLabel}
              </label>
              <select
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value as any)}
                className={`w-full px-3 py-2.5 text-xs sm:text-sm font-semibold rounded-xl border outline-none cursor-pointer transition-colors ${
                  theme === 'dark'
                    ? 'bg-[#070E1E] border-slate-700 text-white focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/40'
                    : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-cyan-600 focus:bg-white'
                }`}
              >
                <option value="all">{t.catalogSection.priceAll}</option>
                <option value="under25">{t.catalogSection.priceUnder25}</option>
                <option value="25to50">{t.catalogSection.price25to50}</option>
                <option value="50plus">{t.catalogSection.price50Plus}</option>
                <option value="contact">{t.catalogSection.priceContact}</option>
              </select>
            </div>

            {/* Sort Order */}
            <div>
              <label
                className={`text-[11px] font-black uppercase tracking-wider block mb-1.5 ${
                  theme === 'dark' ? 'text-slate-200' : 'text-slate-700'
                }`}
              >
                {t.catalogSection.sortBy}
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className={`w-full px-3 py-2.5 text-xs sm:text-sm font-semibold rounded-xl border outline-none cursor-pointer transition-colors ${
                  theme === 'dark'
                    ? 'bg-[#070E1E] border-slate-700 text-white focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/40'
                    : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-cyan-600 focus:bg-white'
                }`}
              >
                <option value="popular">{t.catalogSection.sortPopular}</option>
                <option value="priceAsc">{t.catalogSection.sortPriceAsc}</option>
                <option value="priceDesc">{t.catalogSection.sortPriceDesc}</option>
                <option value="name">{t.catalogSection.sortName}</option>
              </select>
            </div>
          </div>

          {/* Active Filter Tags */}
          {(selectedCategory !== 'all' || searchQuery !== '' || priceFilter !== 'all' || sortBy !== 'popular') && (
            <div
              className={`flex flex-wrap items-center gap-2 mt-4 pt-3 border-t text-xs ${
                theme === 'dark' ? 'border-slate-800 text-slate-200' : 'border-slate-200 text-slate-800'
              }`}
            >
              <span className="font-bold">Active filters:</span>

              {selectedCategory !== 'all' && (
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg font-bold border ${
                    theme === 'dark'
                      ? 'bg-cyan-500/20 text-cyan-200 border-cyan-500/40'
                      : 'bg-cyan-100 text-cyan-900 border-cyan-300'
                  }`}
                >
                  Category: {categories.find((c) => c.id === selectedCategory)?.name || selectedCategory}
                  <button type="button" onClick={() => onSelectCategory('all')} aria-label="Remove category filter">
                    <X className="w-3.5 h-3.5 hover:opacity-75 cursor-pointer" />
                  </button>
                </span>
              )}

              {searchQuery && (
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg font-bold border ${
                    theme === 'dark'
                      ? 'bg-cyan-500/20 text-cyan-200 border-cyan-500/40'
                      : 'bg-cyan-100 text-cyan-900 border-cyan-300'
                  }`}
                >
                  Query: "{searchQuery}"
                  <button type="button" onClick={() => setSearchQuery('')} aria-label="Remove search query filter">
                    <X className="w-3.5 h-3.5 hover:opacity-75 cursor-pointer" />
                  </button>
                </span>
              )}

              {priceFilter !== 'all' && (
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg font-bold border ${
                    theme === 'dark'
                      ? 'bg-cyan-500/20 text-cyan-200 border-cyan-500/40'
                      : 'bg-cyan-100 text-cyan-900 border-cyan-300'
                  }`}
                >
                  Price: {priceFilter}
                  <button type="button" onClick={() => setPriceFilter('all')} aria-label="Remove price filter">
                    <X className="w-3.5 h-3.5 hover:opacity-75 cursor-pointer" />
                  </button>
                </span>
              )}

              <button
                type="button"
                onClick={handleResetFilters}
                className="text-xs text-cyan-400 hover:text-cyan-300 underline font-black ml-auto cursor-pointer"
              >
                {t.catalogSection.clearFilters}
              </button>
            </div>
          )}
        </div>

        {/* Services Grid: 2 columns on mobile for compact, easy-to-browse layout */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3.5 md:gap-5">
            {filteredServices.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                lang={lang}
                theme={theme}
                onOpenDetails={onOpenDetails}
                index={index}
              />
            ))}
          </div>
        ) : (
          <div
            className={`text-center py-16 px-4 rounded-3xl border ${
              theme === 'dark'
                ? 'bg-slate-900/50 border-slate-800 text-slate-300'
                : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            <Layers className="w-12 h-12 text-slate-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold mb-1">{t.catalogSection.noResults}</h3>
            <p className="text-sm text-slate-400 mb-6">
              Try adjusting your search terms or selecting a different category.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 hover:brightness-110 shadow-md"
            >
              {t.catalogSection.clearFilters}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
