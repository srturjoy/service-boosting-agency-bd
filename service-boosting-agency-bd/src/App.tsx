import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Language, Theme, Service } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustStats } from './components/TrustStats';
import { CategoryFilter } from './components/CategoryFilter';
import { OneStopOverview } from './components/OneStopOverview';
import { ServiceCatalog } from './components/ServiceCatalog';
import { BudgetCalculator } from './components/BudgetCalculator';
import { WhyChooseUs } from './components/WhyChooseUs';
import { HowItWorks } from './components/HowItWorks';
import { CallToActionBanner } from './components/CallToActionBanner';
import { LeadForm } from './components/LeadForm';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { ServiceModal } from './components/ServiceModal';
import { ServicePage } from './components/ServicePage';
import { LegalModal } from './components/LegalModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { BackToTop } from './components/BackToTop';
import { allServices, getServiceBySlug } from './data/services';
import { categories } from './data/categories';
import { Home, AlertCircle } from 'lucide-react';

export default function App() {
  // Persisted Language & Theme Preferences
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('boosting_lang');
      return saved === 'bn' || saved === 'en' ? saved : 'en';
    } catch {
      return 'en';
    }
  });

  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem('boosting_theme');
      return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [selectedCategory, setSelectedCategory] = useState<string | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [dedicatedService, setDedicatedService] = useState<Service | null>(null);
  const [is404, setIs404] = useState<boolean>(false);
  const [prefillService, setPrefillService] = useState<Service | null>(null);
  const [legalModalType, setLegalModalType] = useState<'terms' | 'refund' | 'finance' | null>(null);

  // Store the user's exact catalog scroll position before navigating to details
  const catalogScrollPosRef = useRef<number>(0);
  const selectedServiceRef = useRef<Service | null>(null);
  selectedServiceRef.current = selectedService;
  const dedicatedServiceRef = useRef<Service | null>(null);
  dedicatedServiceRef.current = dedicatedService;

  // Persist language and theme changes
  useEffect(() => {
    try {
      localStorage.setItem('boosting_lang', lang);
    } catch {}
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem('boosting_theme', theme);
    } catch {}
  }, [theme]);

  // Sync body theme classes & html lang attribute
  useEffect(() => {
    document.documentElement.lang = lang;
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.body.className =
        'bg-[#050811] text-slate-100 font-sans antialiased selection:bg-cyan-500/30 selection:text-cyan-200';
    } else {
      document.documentElement.classList.remove('dark');
      document.body.className =
        'bg-slate-50 text-slate-900 font-sans antialiased selection:bg-cyan-500/30 selection:text-cyan-800';
    }
  }, [theme, lang]);

  // Parse URL & Popstate Handler for SPA routing and Android/Browser Back Button
  const handlePopState = useCallback((event: PopStateEvent) => {
    const path = window.location.pathname;
    const hash = window.location.hash;
    const state = event.state;

    // 1. If a modal was open, close it cleanly and restore catalog scroll position
    if (selectedServiceRef.current) {
      setSelectedService(null);
      const restoreY = state?.scrollY ?? catalogScrollPosRef.current ?? 0;
      if (restoreY > 0) {
        requestAnimationFrame(() => {
          window.scrollTo({ top: restoreY, behavior: 'instant' });
        });
      }
    }

    if (legalModalType) {
      setLegalModalType(null);
    }

    // 2. Check pathname for /services/:slug
    if (path.startsWith('/services/')) {
      const slug = path.replace('/services/', '').replace(/\/$/, '');
      if (slug) {
        const found = getServiceBySlug(slug);
        if (found) {
          setDedicatedService(found);
          setIs404(false);
          setSelectedService(null);
          return;
        } else {
          setDedicatedService(null);
          setIs404(true);
          setSelectedService(null);
          return;
        }
      }
    }

    // 3. Check hash for #service-:slug or #services/:slug
    if (hash.startsWith('#service-') || hash.startsWith('#services/')) {
      const slug = hash.replace(/^#(service-|services\/)/, '').replace(/\/$/, '');
      if (slug) {
        const found = getServiceBySlug(slug);
        if (found) {
          setSelectedService(found);
          setDedicatedService(null);
          setIs404(false);
          return;
        }
      }
    }

    // 4. Default to main landing view (Back to Catalog)
    const wasOnDedicatedPage = Boolean(dedicatedServiceRef.current);
    setDedicatedService(null);
    setIs404(false);
    setSelectedService(null);

    // If returning from dedicated page, restore catalog scroll position smoothly
    if (wasOnDedicatedPage) {
      const restoreY = state?.scrollY ?? catalogScrollPosRef.current ?? 0;
      setTimeout(() => {
        if (restoreY > 0) {
          window.scrollTo({ top: restoreY, behavior: 'instant' });
        }
      }, 20);
    }
  }, [legalModalType]);

  // Initial deep link parse on mount
  useEffect(() => {
    const path = window.location.pathname;
    const hash = window.location.hash;

    if (path.startsWith('/services/')) {
      const slug = path.replace('/services/', '').replace(/\/$/, '');
      if (slug) {
        const found = getServiceBySlug(slug);
        if (found) {
          setDedicatedService(found);
          setIs404(false);
          return;
        } else {
          setIs404(true);
          return;
        }
      }
    }

    if (hash.startsWith('#service-') || hash.startsWith('#services/')) {
      const slug = hash.replace(/^#(service-|services\/)/, '').replace(/\/$/, '');
      if (slug) {
        const found = getServiceBySlug(slug);
        if (found) {
          setSelectedService(found);
          return;
        }
      }
    }

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [handlePopState]);

  // Handler: Open Service Modal Details (Pushes clean history state and records scroll)
  const handleOpenDetails = (service: Service) => {
    catalogScrollPosRef.current = window.scrollY;
    // Replace current state with saved scroll position
    window.history.replaceState(
      { ...window.history.state, scrollY: window.scrollY },
      ''
    );
    setSelectedService(service);
    // Push new history state for modal
    window.history.pushState(
      { view: 'modal', modalType: 'service', slug: service.slug, scrollY: window.scrollY },
      '',
      `#service-${service.slug}`
    );
  };

  // Handler: Close Service Modal
  const handleCloseServiceModal = () => {
    if (selectedService) {
      setSelectedService(null);
      if (window.location.hash.startsWith('#service-') || window.history.state?.view === 'modal') {
        window.history.back();
      } else {
        const restoreY = catalogScrollPosRef.current || 0;
        if (restoreY > 0) {
          window.scrollTo({ top: restoreY, behavior: 'instant' });
        }
      }
    }
  };

  // Handler: Open Dedicated Full Service Page
  const handleOpenDedicatedService = (service: Service) => {
    catalogScrollPosRef.current = window.scrollY;
    setSelectedService(null);
    setDedicatedService(service);
    setIs404(false);
    window.history.pushState(
      { view: 'page', slug: service.slug, scrollY: catalogScrollPosRef.current },
      '',
      `/services/${service.slug}`
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handler: Return to catalog from dedicated page
  const handleBackToHome = () => {
    setDedicatedService(null);
    setIs404(false);
    setSelectedService(null);
    if (window.history.length > 1 && window.location.pathname.startsWith('/services/')) {
      window.history.back();
    } else {
      window.history.pushState({ view: 'home', scrollY: catalogScrollPosRef.current }, '', '/');
      const restoreY = catalogScrollPosRef.current || 0;
      if (restoreY > 0) {
        setTimeout(() => {
          window.scrollTo({ top: restoreY, behavior: 'instant' });
        }, 20);
      }
    }
  };

  // Handler: Search submit scroll to catalog
  const handleSearchSubmit = () => {
    if (dedicatedService || is404) {
      handleBackToHome();
      setTimeout(() => {
        const el = document.getElementById('services');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById('services');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Handler: Request quote
  const handleRequestQuote = (service: Service) => {
    setSelectedService(null);
    if (dedicatedService) {
      handleBackToHome();
    }
    setPrefillService(service);
    setTimeout(() => {
      const el = document.getElementById('contact');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  };

  // Handler: Scroll to inquiry
  const handleOpenInquiry = () => {
    if (dedicatedService || is404) {
      handleBackToHome();
    }
    setTimeout(() => {
      const el = document.getElementById('contact');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  };

  // Handler: Select Category
  const handleSelectCategory = (catId: string | 'all') => {
    if (dedicatedService || is404) {
      handleBackToHome();
    }
    setSelectedCategory(catId);
    setTimeout(() => {
      const el = document.getElementById('services');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${theme === 'dark' ? 'bg-[#050811] text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      {/* Fixed Navigation Bar */}
      <Navbar
        lang={lang}
        setLang={setLang}
        theme={theme}
        setTheme={setTheme}
        onOpenLegal={(type) => setLegalModalType(type)}
      />

      {/* Main Content Sections */}
      <main className="flex-1 pt-16">
        {is404 ? (
          /* 404 Service Not Found View */
          <div className="max-w-4xl mx-auto px-4 py-20 text-center">
            <div className="w-16 h-16 rounded-3xl bg-amber-500/20 text-amber-400 border border-amber-500/40 flex items-center justify-center mx-auto mb-6">
              <AlertCircle className="w-8 h-8" />
            </div>
            <h1 className="text-3xl sm:text-5xl font-black mb-4">
              {lang === 'en' ? 'Service Page Not Found' : 'সার্ভিস পেজটি পাওয়া যায়নি'}
            </h1>
            <p className="text-slate-400 max-w-xl mx-auto mb-8 text-sm sm:text-base">
              {lang === 'en'
                ? 'The specific digital marketing service you were looking for might have been moved or updated. Explore our 100+ active services below.'
                : 'আপনার অনুসন্ধানের ডিজিটাল সার্ভিসটি সরানো বা আপডেট করা হতে পারে। অনুগ্রহ করে নিচে আমাদের ১০০+ সক্রিয় সার্ভিস ক্যাটালগ দেখুন।'}
            </p>
            <button
              type="button"
              onClick={handleBackToHome}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-slate-950 bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 hover:brightness-110 shadow-lg cursor-pointer"
            >
              <Home className="w-4 h-4" />
              <span>{lang === 'en' ? 'Back to All Services' : 'সকল সার্ভিসে ফিরে যান'}</span>
            </button>
          </div>
        ) : dedicatedService ? (
          /* Dedicated Indexable SEO Service Page View */
          <ServicePage
            service={dedicatedService}
            lang={lang}
            theme={theme}
            onBack={handleBackToHome}
            onSelectService={handleOpenDedicatedService}
            onRequestQuote={handleRequestQuote}
          />
        ) : (
          /* Full Single Page Experience with One-Stop Architecture */
          <>
            {/* 1. Hero Landing & Search */}
            <Hero
              lang={lang}
              theme={theme}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onSearchSubmit={handleSearchSubmit}
            />

            {/* 2. Trust Stats & Capabilities */}
            <TrustStats lang={lang} theme={theme} />

            {/* 3. Category Filter Grid */}
            <CategoryFilter
              selectedCategory={selectedCategory}
              onSelectCategory={handleSelectCategory}
              lang={lang}
              theme={theme}
            />

            {/* 4. One-Stop Digital Marketing Solution & Topical Clusters */}
            <OneStopOverview
              lang={lang}
              theme={theme}
              onSelectCategory={handleSelectCategory}
              onSelectServiceSlug={(slug) => {
                const s = getServiceBySlug(slug);
                if (s) handleOpenDetails(s);
              }}
            />

            {/* 5. Complete Service Catalog (100+ Services, Platform Tags, Pricing, Filters) */}
            <ServiceCatalog
              lang={lang}
              theme={theme}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onOpenDetails={handleOpenDetails}
            />

            {/* 6. Interactive Budget & Ad Estimator */}
            <BudgetCalculator lang={lang} theme={theme} />

            {/* 7. Why Choose Us (Value Proposition) */}
            <WhyChooseUs lang={lang} theme={theme} />

            {/* 8. How It Works (4-Step Workflow) */}
            <HowItWorks
              lang={lang}
              theme={theme}
              onOpenInquiry={handleOpenInquiry}
            />

            {/* 9. Call to Action Banner */}
            <CallToActionBanner lang={lang} theme={theme} />

            {/* 10. Direct Project Inquiry & WhatsApp Lead Form */}
            <LeadForm
              lang={lang}
              theme={theme}
              prefillService={prefillService}
              onClearPrefill={() => setPrefillService(null)}
            />

            {/* 11. Interactive Frequently Asked Questions */}
            <FAQSection lang={lang} theme={theme} />
          </>
        )}
      </main>

      {/* Footer with Categories, Policy Links, and Contact */}
      <Footer
        lang={lang}
        theme={theme}
        onSelectCategory={(catId) => handleSelectCategory(catId)}
        onOpenLegal={(type) => setLegalModalType(type)}
      />

      {/* Detailed Service 360 View Modal */}
      <ServiceModal
        service={selectedService}
        onClose={handleCloseServiceModal}
        lang={lang}
        theme={theme}
        onSelectService={(service) => {
          setSelectedService(service);
          window.history.replaceState(
            { view: 'modal', modalType: 'service', slug: service.slug, scrollY: catalogScrollPosRef.current },
            '',
            `#service-${service.slug}`
          );
        }}
        onRequestQuote={handleRequestQuote}
        onViewFullPage={handleOpenDedicatedService}
      />

      {/* Policy and Legal Terms Modal */}
      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
        lang={lang}
        theme={theme}
      />

      {/* Persistent Floating WhatsApp Direct Connect */}
      <FloatingWhatsApp lang={lang} theme={theme} />

      {/* Floating Back To Top Button */}
      <BackToTop theme={theme} />
    </div>
  );
}
