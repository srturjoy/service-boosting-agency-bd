import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { Service, Language, Theme } from '../types';
import { categories } from '../data/categories';
import { getRelatedServices, allServices } from '../data/services';
import { getWhatsAppUrlForService, AGENCY_PHONE } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';
import { ServiceIcon } from './ServiceIcon';
import {
  ArrowLeft,
  CheckCircle2,
  Users,
  Layers,
  Sparkles,
  DollarSign,
  ShieldAlert,
  ArrowRight,
  ExternalLink,
  MessageCircle,
  HelpCircle,
  Clock,
  Send,
  Home,
  ChevronRight,
  Share2,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';

interface ServicePageProps {
  service: Service;
  lang: Language;
  theme: Theme;
  onBack: () => void;
  onSelectService: (service: Service) => void;
  onRequestQuote: (service: Service) => void;
}

export const ServicePage: React.FC<ServicePageProps> = ({
  service,
  lang,
  theme,
  onBack,
  onSelectService,
  onRequestQuote,
}) => {
  const category = categories.find((c) => c.id === service.categoryId);
  const relatedServices = getRelatedServices(service);
  const whatsAppUrl = getWhatsAppUrlForService(service, lang);

  // Update Page Title and Meta Description for SEO
  useEffect(() => {
    const title =
      lang === 'en'
        ? `${service.name} in Bangladesh | Boosting Agency BD`
        : `${service.nameBn} - বাংলাদেশ | Boosting Agency BD`;
    document.title = title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        lang === 'en'
          ? `${service.shortDesc} Provided by Boosting Agency BD - One-Stop Digital Marketing Solution in Bangladesh.`
          : `${service.shortDescBn} - বুস্টিং এজেন্সি বিডি দ্বারা পরিচালিত প্রফেশনাল ডিজিটাল সার্ভিস।`
      );
    }

    // Scroll to top of service page on mount
    window.scrollTo({ top: 0, behavior: 'smooth' });

    return () => {
      document.title = 'Boosting Agency BD | One-Stop Digital Marketing Solution in Bangladesh';
    };
  }, [service, lang]);

  // Schema.org Service & Breadcrumb Structured Data
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    'name': service.name,
    'alternateName': service.nameBn,
    'serviceType': 'Digital Marketing',
    'provider': {
      '@type': 'ProfessionalService',
      'name': 'Boosting Agency BD',
      'url': 'https://boostingagencyofficial.site/',
      'telephone': '+8801518961899',
      'email': 'turjoy144@gmail.com',
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': 'Mirpur-2',
        'addressLocality': 'Dhaka',
        'addressCountry': 'BD',
      },
    },
    'areaServed': {
      '@type': 'Country',
      'name': 'Bangladesh',
    },
    'description': service.fullDesc,
    'offers': {
      '@type': 'Offer',
      'priceCurrency': 'USD',
      'price': service.startingPrice ? String(service.startingPrice) : '0',
      'priceSpecification': {
        '@type': 'PriceSpecification',
        'price': service.startingPrice ? String(service.startingPrice) : '0',
        'priceCurrency': 'USD',
        'valueAddedTaxIncluded': true,
      },
    },
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': 'https://boostingagencyofficial.site/',
      },
      {
        '@type': 'ListItem',
        'position': 2,
        'name': category?.name || 'Services',
        'item': `https://boostingagencyofficial.site/#category-${service.categoryId}`,
      },
      {
        '@type': 'ListItem',
        'position': 3,
        'name': service.name,
        'item': `https://boostingagencyofficial.site/services/${service.slug}`,
      },
    ],
  };

  return (
    <article className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Dynamic JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Breadcrumb Navigation Trail */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center flex-wrap gap-2 text-xs font-semibold">
          <li className="flex items-center gap-1 text-slate-400 hover:text-cyan-400">
            <Home className="w-3.5 h-3.5" />
            <button type="button" onClick={onBack} className="hover:underline cursor-pointer">
              {lang === 'en' ? 'Home' : 'হোম'}
            </button>
          </li>
          <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
          <li className="flex items-center gap-1 text-slate-400 hover:text-cyan-400">
            <button type="button" onClick={onBack} className="hover:underline cursor-pointer">
              {lang === 'en' ? 'Services' : 'সার্ভিসসমূহ'}
            </button>
          </li>
          {category && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              <li className="text-slate-400">
                <span>{lang === 'en' ? category.name : category.nameBn}</span>
              </li>
            </>
          )}
          <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
          <li className="text-cyan-400 font-bold truncate max-w-[200px] sm:max-w-none">
            <span>{lang === 'en' ? service.name : service.nameBn}</span>
          </li>
        </ol>
      </nav>

      {/* Back to Catalog Button */}
      <div className="mb-8">
        <button
          type="button"
          onClick={onBack}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
            theme === 'dark'
              ? 'border-slate-700 bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800'
              : 'border-slate-300 bg-white text-slate-700 hover:text-black hover:bg-slate-100 shadow-sm'
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{lang === 'en' ? 'Back to All Services' : 'সকল সার্ভিসে ফিরে যান'}</span>
        </button>
      </div>

      {/* Service Hero Card */}
      <header
        className={`p-6 sm:p-10 rounded-3xl border mb-10 relative overflow-hidden ${
          theme === 'dark'
            ? 'bg-slate-900/80 border-slate-800 shadow-2xl'
            : 'bg-white border-slate-200 shadow-xl'
        }`}
      >
        {/* Dynamic Top Glow */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-500 opacity-90" />

        <div className="flex flex-wrap items-center gap-2.5 mb-4">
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
            className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${
              theme === 'dark'
                ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30'
                : 'bg-cyan-50 text-cyan-900 border-cyan-200'
            }`}
          >
            {category ? (lang === 'en' ? category.name : category.nameBn) : 'Digital Marketing'}
          </span>

          <span
            className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${
              theme === 'dark'
                ? 'bg-slate-800 text-slate-300 border-slate-700'
                : 'bg-slate-100 text-slate-700 border-slate-300'
            }`}
          >
            Platform: {service.platform.toUpperCase()}
          </span>

          {service.badge && (
            <span className="px-3 py-1 rounded-full text-xs font-black text-slate-950 bg-gradient-to-r from-amber-300 to-amber-400 shadow-sm flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? service.badge : service.badgeBn}</span>
            </span>
          )}
        </div>

        {/* Exact H1 for SEO */}
        <h1
          className={`text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-4 ${
            theme === 'dark' ? 'text-white' : 'text-slate-950'
          }`}
        >
          {lang === 'en' ? service.name : service.nameBn}
        </h1>

        {lang === 'bn' && (
          <div className="text-sm font-semibold text-cyan-400 mb-4">
            English Title: {service.name}
          </div>
        )}

        <p
          className={`text-base sm:text-lg leading-relaxed max-w-3xl mb-8 ${
            theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
          }`}
        >
          {lang === 'en' ? service.fullDesc : service.fullDescBn}
        </p>

        {/* Pricing Banner & Call to Action */}
        <div
          className={`p-5 rounded-2xl border flex flex-col sm:flex-row items-center justify-between gap-4 ${
            theme === 'dark'
              ? 'bg-slate-950/60 border-slate-800'
              : 'bg-slate-50 border-slate-300'
          }`}
        >
          <div className="flex items-baseline gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {lang === 'en' ? 'Starting From:' : 'প্রারম্ভিক সার্ভিস ফি:'}
            </span>
            {service.startingPrice !== null ? (
              <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400">
                ${service.startingPrice}{' '}
                <span className="text-xs font-medium text-slate-400">USD</span>
              </span>
            ) : (
              <span className="text-xl font-bold text-amber-400">
                {lang === 'en' ? 'Contact for Quotation' : 'কোটেশনের জন্য যোগাযোগ করুন'}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => onRequestQuote(service)}
              className={`flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                theme === 'dark'
                  ? 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                  : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100 shadow-sm'
              }`}
            >
              {lang === 'en' ? 'Request Project Quote' : 'কোটেশন রিকোয়েস্ট'}
            </button>

            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl text-xs sm:text-sm font-black text-white bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:from-[#20bd5a] hover:to-[#0f7a6d] shadow-lg shadow-[#25D366]/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>{lang === 'en' ? 'WhatsApp Direct' : 'হোয়াটসঅ্যাপে কথা বলুন'}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Left 2 Columns: Deliverables, Target Audience, Workflow */}
        <div className="lg:col-span-2 space-y-8">
          {/* What is Provided (Deliverables) */}
          <section
            className={`p-6 sm:p-8 rounded-3xl border ${
              theme === 'dark'
                ? 'bg-slate-900/60 border-slate-800'
                : 'bg-white border-slate-200 shadow-md'
            }`}
          >
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-black uppercase tracking-wider mb-2">
              <Layers className="w-4 h-4" />
              <span>{lang === 'en' ? 'Service Breakdown' : 'সার্ভিসের বিবরণ'}</span>
            </div>
            <h2
              className={`text-xl sm:text-2xl font-black mb-6 ${
                theme === 'dark' ? 'text-white' : 'text-slate-950'
              }`}
            >
              {lang === 'en'
                ? `What We Provide in ${service.name}`
                : `${service.nameBn}-এ কি কি অন্তর্ভুক্ত রয়েছে`}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {(lang === 'en' ? service.deliverables : service.deliverablesBn).map((item, idx) => (
                <div
                  key={idx}
                  className={`p-3.5 rounded-2xl border flex items-start gap-3 ${
                    theme === 'dark'
                      ? 'bg-slate-800/50 border-slate-700/60'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span
                    className={`text-xs sm:text-sm font-semibold leading-snug ${
                      theme === 'dark' ? 'text-slate-200' : 'text-slate-800'
                    }`}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Who Needs This Service */}
          <section
            className={`p-6 sm:p-8 rounded-3xl border ${
              theme === 'dark'
                ? 'bg-slate-900/60 border-slate-800'
                : 'bg-white border-slate-200 shadow-md'
            }`}
          >
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-black uppercase tracking-wider mb-2">
              <Users className="w-4 h-4" />
              <span>{lang === 'en' ? 'Ideal Clients' : 'কার জন্য প্রযোজ্য'}</span>
            </div>
            <h2
              className={`text-xl sm:text-2xl font-black mb-6 ${
                theme === 'dark' ? 'text-white' : 'text-slate-950'
              }`}
            >
              {lang === 'en'
                ? `Who Should Choose ${service.name}`
                : `কাদের জন্য ${service.nameBn} প্রয়োজনীয়`}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {(lang === 'en' ? service.targetAudience : service.targetAudienceBn).map((item, idx) => (
                <div
                  key={idx}
                  className={`p-3.5 rounded-2xl border flex items-start gap-3 ${
                    theme === 'dark'
                      ? 'bg-slate-800/50 border-slate-700/60'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span
                    className={`text-xs sm:text-sm font-semibold leading-snug ${
                      theme === 'dark' ? 'text-slate-200' : 'text-slate-800'
                    }`}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Step-by-Step Implementation Workflow */}
          <section
            className={`p-6 sm:p-8 rounded-3xl border ${
              theme === 'dark'
                ? 'bg-slate-900/60 border-slate-800'
                : 'bg-white border-slate-200 shadow-md'
            }`}
          >
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-black uppercase tracking-wider mb-2">
              <Clock className="w-4 h-4" />
              <span>{lang === 'en' ? 'Execution Roadmap' : 'কাজের ধাপসমূহ'}</span>
            </div>
            <h2
              className={`text-xl sm:text-2xl font-black mb-6 ${
                theme === 'dark' ? 'text-white' : 'text-slate-950'
              }`}
            >
              {lang === 'en'
                ? `How We Execute ${service.name}`
                : `আমরা যেভাবে কাজটি বাস্তবায়ন করি`}
            </h2>

            <div className="space-y-4">
              {(lang === 'en' ? service.processSteps : service.processStepsBn).map((step, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-2xl border flex items-start gap-4 ${
                    theme === 'dark'
                      ? 'bg-slate-800/40 border-slate-700/60'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <span className="w-8 h-8 rounded-full bg-cyan-400/20 text-cyan-400 border border-cyan-400/40 flex items-center justify-center font-bold text-sm shrink-0">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3
                      className={`text-sm sm:text-base font-bold mb-1 ${
                        theme === 'dark' ? 'text-white' : 'text-slate-950'
                      }`}
                    >
                      Step {idx + 1}
                    </h3>
                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {step}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Service FAQ */}
          <section
            className={`p-6 sm:p-8 rounded-3xl border ${
              theme === 'dark'
                ? 'bg-slate-900/60 border-slate-800'
                : 'bg-white border-slate-200 shadow-md'
            }`}
          >
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-black uppercase tracking-wider mb-2">
              <HelpCircle className="w-4 h-4" />
              <span>{lang === 'en' ? 'Frequent Questions' : 'সাধারণ জিজ্ঞাসা'}</span>
            </div>
            <h2
              className={`text-xl sm:text-2xl font-black mb-6 ${
                theme === 'dark' ? 'text-white' : 'text-slate-950'
              }`}
            >
              {lang === 'en' ? 'Frequently Asked Questions' : 'সচরাচর জিজ্ঞাসিত প্রশ্ন'}
            </h2>

            <div className="space-y-4">
              <div
                className={`p-4 rounded-2xl border ${
                  theme === 'dark'
                    ? 'bg-slate-800/40 border-slate-700/60'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <h3
                  className={`text-sm font-bold mb-1 ${
                    theme === 'dark' ? 'text-white' : 'text-slate-950'
                  }`}
                >
                  {lang === 'en'
                    ? `How long does it take to setup ${service.name}?`
                    : `${service.nameBn} সেটআপ করতে কত সময় লাগে?`}
                </h3>
                <p className="text-xs leading-relaxed">
                  {lang === 'en'
                    ? `Standard execution typically takes 24–48 hours after requirement confirmation and account access handover.`
                    : `প্রয়োজনীয় তথ্য ও অ্যাকাউন্টের অ্যাক্সেস পাওয়ার ২৪ থেকে ৪৮ ঘণ্টার মধ্যে কাজ সম্পন্ন করা হয়।`}
                </p>
              </div>

              <div
                className={`p-4 rounded-2xl border ${
                  theme === 'dark'
                    ? 'bg-slate-800/40 border-slate-700/60'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <h3
                  className={`text-sm font-bold mb-1 ${
                    theme === 'dark' ? 'text-white' : 'text-slate-950'
                  }`}
                >
                  {lang === 'en'
                    ? `Is ad spend included in the starting price?`
                    : `সার্ভিস ফির মধ্যে কি বিজ্ঞাপনী ডলার অন্তর্ভুক্ত?`}
                </h3>
                <p className="text-xs leading-relaxed">
                  {lang === 'en'
                    ? `Starting prices cover our strategic setup, technical configuration, and management fees. Third-party ad spend is separate unless a custom package is agreed upon.`
                    : `প্রারম্ভিক মূল্য এজেন্সির সেটআপ ও ম্যানেজমেন্ট ফির জন্য। বিজ্ঞাপনী ডলার খরচ ক্লায়েন্টের বাজেট অনুযায়ী আলাদাভাবে নির্ধারিত হয়।`}
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Pricing Transparency, Related Services, Keywords */}
        <div className="space-y-6">
          {/* Pricing Transparency Note */}
          <div
            className={`p-6 rounded-3xl border ${
              theme === 'dark'
                ? 'bg-slate-900/90 border-slate-800'
                : 'bg-white border-slate-200 shadow-md'
            }`}
          >
            <div className="flex items-center gap-2 text-amber-400 text-xs font-black uppercase tracking-wider mb-2">
              <ShieldAlert className="w-4 h-4" />
              <span>{lang === 'en' ? 'Pricing Policy' : 'মূল্য সংক্রান্ত নীতি'}</span>
            </div>
            <h3
              className={`text-base font-bold mb-3 ${
                theme === 'dark' ? 'text-white' : 'text-slate-950'
              }`}
            >
              {lang === 'en' ? 'Transparent Service Pricing' : 'স্বচ্ছ মূল্য নীতিমালা'}
            </h3>
            <p
              className={`text-xs leading-relaxed ${
                theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {lang === 'en'
                ? 'Displayed prices represent starting service fees. Final costs depend on campaign scale, creative assets, targeting depth, and platform requirements.'
                : 'প্রদর্শিত মূল্য প্রারম্ভিক সার্ভিস ফি। প্রজেক্টের পরিধি, ক্যাম্পেইনের সময়কাল ও ক্রিয়েটিভের সংখ্যার উপর ভিত্তি করে চূড়ান্ত কোটেশন প্রদান করা হয়।'}
            </p>
          </div>

          {/* Related Topical Services */}
          <div
            className={`p-6 rounded-3xl border ${
              theme === 'dark'
                ? 'bg-slate-900/90 border-slate-800'
                : 'bg-white border-slate-200 shadow-md'
            }`}
          >
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-black uppercase tracking-wider mb-3">
              <Sparkles className="w-4 h-4" />
              <span>{lang === 'en' ? 'Related Services' : 'সম্পর্কিত সার্ভিসসমূহ'}</span>
            </div>
            <h3
              className={`text-base font-bold mb-4 ${
                theme === 'dark' ? 'text-white' : 'text-slate-950'
              }`}
            >
              {lang === 'en' ? 'Combine for Better Results' : 'এক সাথে ব্যবহারের উপযোগী'}
            </h3>

            <div className="space-y-3">
              {relatedServices.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectService(rel)}
                  className={`w-full p-3.5 rounded-2xl border text-left transition-all flex items-center justify-between gap-3 cursor-pointer ${
                    theme === 'dark'
                      ? 'bg-slate-800/40 border-slate-700 hover:border-cyan-500/50 hover:bg-slate-800'
                      : 'bg-slate-50 border-slate-200 hover:border-cyan-400 hover:bg-slate-100'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <h4
                      className={`text-xs sm:text-sm font-bold truncate ${
                        theme === 'dark' ? 'text-white' : 'text-slate-950'
                      }`}
                    >
                      {lang === 'en' ? rel.name : rel.nameBn}
                    </h4>
                    <p
                      className={`text-[11px] truncate ${
                        theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    >
                      {rel.startingPrice ? `Starting $${rel.startingPrice}` : 'Custom Pricing'}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-cyan-400 shrink-0" />
                </button>
              ))}
            </div>
          </div>

          {/* Topical Keywords for Indexation */}
          {service.keywords && service.keywords.length > 0 && (
            <div
              className={`p-6 rounded-3xl border ${
                theme === 'dark'
                  ? 'bg-slate-900/90 border-slate-800'
                  : 'bg-white border-slate-200 shadow-md'
              }`}
            >
              <h4
                className={`text-xs font-black uppercase tracking-wider mb-3 ${
                  theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                {lang === 'en' ? 'Topical Keywords' : 'টপিক্যাল কিওয়ার্ড'}
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {service.keywords.map((kw, i) => (
                  <span
                    key={i}
                    className={`text-[11px] font-medium px-2.5 py-1 rounded-lg ${
                      theme === 'dark'
                        ? 'bg-slate-800 text-slate-300 border border-slate-700'
                        : 'bg-slate-100 text-slate-700 border border-slate-300'
                    }`}
                  >
                    #{kw}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};
