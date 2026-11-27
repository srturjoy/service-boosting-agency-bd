import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';
import { Language, Theme } from '../types';
import { translations } from '../data/translations';
import { useModalHistory } from '../hooks/useModalHistory';
import {
  MAIN_WEBSITE_URL,
  WHATSAPP_INT_PHONE,
  getGeneralWhatsAppUrl,
} from '../utils/whatsapp';
import {
  Menu,
  X,
  ExternalLink,
  MessageCircle,
  Sun,
  Moon,
  Globe,
  ChevronDown,
  Shield,
  FileText,
  DollarSign,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  onOpenLegal: (type: 'terms' | 'refund' | 'finance') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  setLang,
  theme,
  setTheme,
  onOpenLegal,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [legalDropdownOpen, setLegalDropdownOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const t = translations[lang];

  // Mobile menu history management (pressing back button on phone closes drawer and keeps user on site)
  const { handleClose: closeMobileMenu } = useModalHistory(
    'mobile-menu',
    mobileMenuOpen,
    () => setMobileMenuOpen(false)
  );

  // Monitor scroll for shrink and background opacity
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Monitor active section
  useEffect(() => {
    const sections = ['hero', 'services', 'categories', 'why-us', 'how-it-works', 'faq', 'contact'];
    
    const handleScrollSpy = () => {
      const scrollPosition = window.scrollY + 120;
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    handleScrollSpy();
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { id: 'hero', label: lang === 'en' ? 'Home' : 'হোম', href: '#hero' },
    { id: 'services', label: t.nav.services, href: '#services' },
    { id: 'categories', label: t.nav.categories, href: '#categories' },
    { id: 'one-stop-solution', label: lang === 'en' ? 'One-Stop Solution' : 'ওয়ান-স্টপ সল্যুশন', href: '#one-stop-solution' },
    { id: 'why-us', label: t.nav.whyUs, href: '#why-us' },
    { id: 'how-it-works', label: t.nav.howItWorks, href: '#how-it-works' },
    { id: 'faq', label: t.nav.faqs, href: '#faq' },
    { id: 'contact', label: t.nav.contact, href: '#contact' },
  ];

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? theme === 'dark'
            ? 'bg-[#050B17]/95 backdrop-blur-xl border-b border-cyan-500/20 shadow-xl shadow-black/40 py-2.5'
            : 'bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-md shadow-slate-200/50 py-2.5'
          : theme === 'dark'
          ? 'bg-[#050B17]/85 backdrop-blur-md border-b border-cyan-500/15 py-3.5 sm:py-4'
          : 'bg-white/90 backdrop-blur-md border-b border-slate-200/80 py-3.5 sm:py-4 shadow-xs'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 sm:gap-6">
          {/* Brand Logo (Left) */}
          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href="#hero"
            aria-label="Boosting Agency BD Home"
            className="flex items-center group shrink-0 focus:outline-none"
          >
            <BrandLogo size={isScrolled ? 'sm' : 'md'} theme={theme} />
          </motion.a>

          {/* Desktop Navigation Links (Center) */}
          <nav
            className={`hidden lg:flex items-center gap-1 xl:gap-1.5 px-3 py-1 rounded-full border backdrop-blur-md ${
              theme === 'dark'
                ? 'border-slate-700/80 bg-[#0B1120]/80'
                : 'border-slate-200 bg-slate-100/90'
            }`}
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative px-3 py-1.5 rounded-full text-xs xl:text-sm font-bold transition-colors duration-200 ${
                    isActive
                      ? theme === 'dark'
                        ? 'text-cyan-300'
                        : 'text-cyan-900'
                      : theme === 'dark'
                      ? 'text-slate-200 hover:text-white hover:bg-slate-800/60'
                      : 'text-slate-700 hover:text-slate-950 hover:bg-slate-200/60'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                      className={`absolute inset-0 rounded-full ${
                        theme === 'dark'
                          ? 'bg-cyan-500/20 border border-cyan-500/40 shadow-sm shadow-cyan-500/20'
                          : 'bg-cyan-100/90 border border-cyan-300 shadow-xs'
                      }`}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}

            {/* Legal Dropdown in Navigation */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLegalDropdownOpen(!legalDropdownOpen)}
                onBlur={() => setTimeout(() => setLegalDropdownOpen(false), 250)}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs xl:text-sm font-bold transition-colors cursor-pointer ${
                  legalDropdownOpen
                    ? theme === 'dark'
                      ? 'text-cyan-300 bg-cyan-500/20'
                      : 'text-cyan-900 bg-cyan-100'
                    : theme === 'dark'
                    ? 'text-slate-200 hover:text-white hover:bg-slate-800/60'
                    : 'text-slate-700 hover:text-slate-950 hover:bg-slate-200/60'
                }`}
              >
                <span>{t.nav.terms}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    legalDropdownOpen ? 'rotate-180 text-cyan-400' : 'text-slate-400'
                  }`}
                />
              </button>

              <AnimatePresence>
                {legalDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className={`absolute top-full right-0 mt-2 w-64 rounded-2xl p-2 shadow-2xl border backdrop-blur-xl z-50 ${
                      theme === 'dark'
                        ? 'bg-[#0B1120] border-slate-700/80 text-slate-100 shadow-black/90'
                        : 'bg-white border-slate-200 text-slate-900 shadow-xl shadow-slate-300/70'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onOpenLegal('terms');
                        setLegalDropdownOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 text-xs rounded-xl text-left transition-colors font-medium cursor-pointer ${
                        theme === 'dark'
                          ? 'hover:bg-cyan-500/15 hover:text-cyan-300 text-slate-200'
                          : 'hover:bg-cyan-50 hover:text-cyan-900 text-slate-800'
                      }`}
                    >
                      <div className="w-7 h-7 rounded-lg bg-cyan-500/15 text-cyan-400 flex items-center justify-center shrink-0">
                        <Shield className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="font-bold">{t.nav.terms}</div>
                        <div
                          className={`text-[10px] ${
                            theme === 'dark' ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          {lang === 'en' ? 'Scope & Campaign Rules' : 'সেবার পরিধি ও শর্ত'}
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onOpenLegal('refund');
                        setLegalDropdownOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 text-xs rounded-xl text-left transition-colors font-medium cursor-pointer ${
                        theme === 'dark'
                          ? 'hover:bg-emerald-500/15 hover:text-emerald-300 text-slate-200'
                          : 'hover:bg-emerald-50 hover:text-emerald-900 text-slate-800'
                      }`}
                    >
                      <div className="w-7 h-7 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0">
                        <FileText className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="font-bold">{t.nav.refund}</div>
                        <div
                          className={`text-[10px] ${
                            theme === 'dark' ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          {lang === 'en' ? '$100 Rule & Unused Balance' : 'রিফান্ড ও ক্যান্সেলেশন'}
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onOpenLegal('finance');
                        setLegalDropdownOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 text-xs rounded-xl text-left transition-colors font-medium cursor-pointer ${
                        theme === 'dark'
                          ? 'hover:bg-amber-500/15 hover:text-amber-300 text-slate-200'
                          : 'hover:bg-amber-50 hover:text-amber-900 text-slate-800'
                      }`}
                    >
                      <div className="w-7 h-7 rounded-lg bg-amber-500/15 text-amber-400 flex items-center justify-center shrink-0">
                        <DollarSign className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="font-bold">{t.nav.financeTerms}</div>
                        <div
                          className={`text-[10px] ${
                            theme === 'dark' ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          {lang === 'en' ? 'Advance Payment & BDT Rates' : 'পেমেন্ট ও ডলার রেট'}
                        </div>
                      </div>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Desktop Right Actions (Right) */}
          <div className="hidden lg:flex items-center gap-2.5 xl:gap-3">
            {/* Segmented EN / বাংলা Switcher */}
            <div
              className={`p-0.5 rounded-full border flex items-center ${
                theme === 'dark'
                  ? 'bg-slate-900/90 border-slate-700/80'
                  : 'bg-slate-100 border-slate-300'
              }`}
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  lang === 'en'
                    ? 'bg-cyan-500 text-slate-950 shadow-sm font-black'
                    : theme === 'dark'
                    ? 'text-slate-300 hover:text-white'
                    : 'text-slate-700 hover:text-slate-950'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('bn')}
                className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  lang === 'bn'
                    ? 'bg-cyan-500 text-slate-950 shadow-sm font-black'
                    : theme === 'dark'
                    ? 'text-slate-300 hover:text-white'
                    : 'text-slate-700 hover:text-slate-950'
                }`}
              >
                বাংলা
              </button>
            </div>

            {/* Dark/Light Mode Switcher */}
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label="Toggle dark and light theme"
              className={`p-2 rounded-full border transition-colors cursor-pointer ${
                theme === 'dark'
                  ? 'border-slate-700/80 bg-slate-800/80 text-amber-300 hover:border-cyan-400 hover:bg-slate-800'
                  : 'border-slate-300 bg-white text-slate-800 hover:border-slate-400 hover:bg-slate-50 shadow-sm'
              }`}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </motion.button>

            {/* WhatsApp Pill CTA */}
            <motion.a
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.96 }}
              id="nav-whatsapp-btn"
              href={getGeneralWhatsAppUrl(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="relative group inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-black text-white bg-[#25D366] hover:bg-[#20bd5a] shadow-lg shadow-[#25D366]/30 transition-all shrink-0 cursor-pointer"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </span>
              <WhatsAppIcon className="w-4 h-4" />
              <span>{t.nav.chatWhatsApp}</span>
            </motion.a>
          </div>

          {/* Mobile Right Quick Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            {/* Quick Lang Switch */}
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}
              className={`px-2.5 py-1 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                theme === 'dark'
                  ? 'border-slate-700 bg-slate-900 text-cyan-300'
                  : 'border-slate-300 bg-white text-cyan-800 shadow-sm font-extrabold'
              }`}
            >
              {lang === 'en' ? 'বাংলা' : 'EN'}
            </button>

            {/* Quick Theme Switch */}
            <button
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className={`p-1.5 rounded-full border transition-all cursor-pointer ${
                theme === 'dark'
                  ? 'border-slate-700 bg-slate-900 text-amber-300'
                  : 'border-slate-300 bg-white text-slate-800 shadow-sm'
              }`}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Animated Hamburger Button */}
            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={() => (mobileMenuOpen ? closeMobileMenu() : setMobileMenuOpen(true))}
              aria-label={mobileMenuOpen ? 'Close mobile menu' : 'Open mobile menu'}
              className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                theme === 'dark'
                  ? 'border-slate-700 bg-slate-900 text-slate-100'
                  : 'border-slate-300 bg-white text-slate-900 shadow-sm'
              }`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-cyan-400" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay & Panel with Motion */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeMobileMenu}
            className="fixed inset-0 top-[60px] z-50 lg:hidden bg-black/75 backdrop-blur-md"
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              id="mobile-drawer"
              className={`h-full overflow-y-auto p-5 sm:p-6 space-y-6 flex flex-col justify-between border-t transition-all ${
                theme === 'dark'
                  ? 'bg-[#050B17] border-slate-800 text-slate-200'
                  : 'bg-white border-slate-200 text-slate-900'
              }`}
            >
              {/* Mobile Drawer Top Bar with Explicit Close (X) button */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-700/60 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs font-black uppercase tracking-wider text-cyan-400">
                    {lang === 'en' ? 'Navigation Menu' : 'ন্যাভিগেশন মেনু'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={closeMobileMenu}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black border transition-all cursor-pointer ${
                    theme === 'dark'
                      ? 'border-slate-700 bg-slate-800 text-slate-200 hover:text-white hover:bg-slate-700 hover:border-cyan-400'
                      : 'border-slate-300 bg-slate-100 text-slate-800 hover:text-black hover:bg-slate-200'
                  }`}
                >
                  <X className="w-3.5 h-3.5" />
                  <span>{lang === 'en' ? 'Close' : 'বন্ধ করুন'}</span>
                </button>
              </div>

              {/* Primary Nav Links */}
              <div className="space-y-1">
                <div
                  className={`text-[11px] font-extrabold uppercase tracking-wider mb-2 px-3 ${
                    theme === 'dark' ? 'text-cyan-400' : 'text-cyan-700'
                  }`}
                >
                  {lang === 'en' ? 'Navigation' : 'মেনু'}
                </div>
                {navLinks.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      onClick={closeMobileMenu}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-bold transition-all ${
                        isActive
                          ? theme === 'dark'
                            ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                            : 'bg-cyan-100 text-cyan-900 border border-cyan-300'
                          : theme === 'dark'
                          ? 'text-slate-100 hover:bg-slate-900 hover:text-cyan-300'
                          : 'text-slate-800 hover:bg-slate-100 hover:text-cyan-700'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="text-xs text-slate-400">→</span>
                    </a>
                  );
                })}
              </div>

              {/* Legal Links */}
              <div
                className={`pt-4 border-t space-y-1 ${
                  theme === 'dark' ? 'border-slate-800' : 'border-slate-200'
                }`}
              >
                <div
                  className={`text-[11px] font-extrabold uppercase tracking-wider mb-2 px-3 ${
                    theme === 'dark' ? 'text-cyan-400' : 'text-cyan-700'
                  }`}
                >
                  {lang === 'en' ? 'Policies & Security' : 'পলিসি ও শর্তাবলী'}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onOpenLegal('terms');
                    closeMobileMenu();
                  }}
                  className={`w-full text-left px-4 py-2.5 text-sm rounded-xl font-bold flex items-center gap-3 transition-colors cursor-pointer ${
                    theme === 'dark'
                      ? 'hover:bg-cyan-500/10 text-slate-200 hover:text-white'
                      : 'hover:bg-slate-100 text-slate-800 hover:text-black'
                  }`}
                >
                  <Shield className="w-4 h-4 text-cyan-400" />
                  <span>{t.nav.terms}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onOpenLegal('refund');
                    closeMobileMenu();
                  }}
                  className={`w-full text-left px-4 py-2.5 text-sm rounded-xl font-bold flex items-center gap-3 transition-colors cursor-pointer ${
                    theme === 'dark'
                      ? 'hover:bg-emerald-500/10 text-slate-200 hover:text-white'
                      : 'hover:bg-slate-100 text-slate-800 hover:text-black'
                  }`}
                >
                  <FileText className="w-4 h-4 text-emerald-400" />
                  <span>{t.nav.refund}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onOpenLegal('finance');
                    closeMobileMenu();
                  }}
                  className={`w-full text-left px-4 py-2.5 text-sm rounded-xl font-bold flex items-center gap-3 transition-colors cursor-pointer ${
                    theme === 'dark'
                      ? 'hover:bg-amber-500/10 text-slate-200 hover:text-white'
                      : 'hover:bg-slate-100 text-slate-800 hover:text-black'
                  }`}
                >
                  <DollarSign className="w-4 h-4 text-amber-400" />
                  <span>{t.nav.financeTerms}</span>
                </button>
              </div>

              {/* Direct Action CTAs */}
              <div
                className={`pt-4 border-t space-y-3 ${
                  theme === 'dark' ? 'border-slate-800' : 'border-slate-200'
                }`}
              >
                <a
                  href={getGeneralWhatsAppUrl(lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-2xl text-sm font-black text-white bg-[#25D366] hover:bg-[#20bd5a] shadow-lg shadow-[#25D366]/30 active:scale-98"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>{t.nav.chatWhatsApp}</span>
                </a>

                <a
                  href={MAIN_WEBSITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full flex items-center justify-center gap-2 py-3 rounded-2xl text-xs font-bold border transition-colors ${
                    theme === 'dark'
                      ? 'border-slate-800 bg-slate-900 text-slate-200 hover:text-white'
                      : 'border-slate-300 bg-slate-100 text-slate-800 hover:text-black hover:bg-slate-200'
                  }`}
                >
                  <span>{t.nav.mainWebsite}</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
