import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Language, Theme } from '../types';
import { categories } from '../data/categories';
import { getGeneralWhatsAppUrl, AGENCY_PHONE } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';
import {
  Layers,
  Sparkles,
  CheckCircle2,
  TrendingUp,
  ShieldCheck,
  Zap,
  Target,
  BarChart3,
  Search,
  Palette,
  ArrowRight,
  Globe2,
  Users2,
  HelpCircle,
  ChevronDown,
  Building2,
  MessageCircle,
} from 'lucide-react';

interface OneStopOverviewProps {
  lang: Language;
  theme: Theme;
  onSelectCategory: (categoryId: string) => void;
  onSelectServiceSlug?: (slug: string) => void;
}

export const OneStopOverview: React.FC<OneStopOverviewProps> = ({
  lang,
  theme,
  onSelectCategory,
  onSelectServiceSlug,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const pillars = [
    {
      id: 'facebook-instagram',
      titleEn: 'Meta Advertising Ecosystem',
      titleBn: 'মেটা অ্যাডভার্টাইজিং ইকোসিস্টেম',
      subtitleEn: 'Facebook & Instagram Boosting, Ads Manager, CAPI & Retargeting',
      subtitleBn: 'ফেসবুক ও ইনস্টাগ্রাম বুস্টিং, অ্যাডস ম্যানেজার, CAPI ও রিটার্গেটিং',
      color: 'from-blue-500/20 to-cyan-500/10 border-blue-500/30 text-blue-400',
      icon: Target,
      tags: ['Page Boosting', 'Meta Ads Manager', 'Lead Generation', 'Dynamic Catalogs', 'Custom Audience', 'Retargeting'],
    },
    {
      id: 'google',
      titleEn: 'Google Search & Display Ads',
      titleBn: 'গুগল সার্চ ও ডিসপ্লে বিজ্ঞাপন',
      subtitleEn: 'High-Intent Search Ads, Shopping, Performance Max & Display',
      subtitleBn: 'হাই-ইনটেন্ট সার্চ অ্যাডস, শপিং, পারফরম্যান্স ম্যাক্স ও ডিসপ্লে',
      color: 'from-emerald-500/20 to-teal-500/10 border-emerald-500/30 text-emerald-400',
      icon: Search,
      tags: ['Search Ads', 'Shopping Ads', 'PMax Campaigns', 'Merchant Center', 'Display Network', 'Call Ads'],
    },
    {
      id: 'youtube',
      titleEn: 'YouTube Marketing & SEO',
      titleBn: 'ইউটিউব মার্কেটিং ও এসইও',
      subtitleEn: 'Video SEO, Channel Growth, In-Stream Ads & Monetization',
      subtitleBn: 'ভিডিও এসইও, চ্যানেল গ্রোথ, ইন-স্ট্রিম বিজ্ঞাপন ও মনিটাইজেশন',
      color: 'from-red-500/20 to-amber-500/10 border-red-500/30 text-red-400',
      icon: TrendingUp,
      tags: ['Video Promotion', 'YouTube SEO', 'Keyword Research', 'Thumbnail Design', 'Channel Audit', 'Monetization'],
    },
    {
      id: 'tiktok',
      titleEn: 'TikTok Ads & Viral Strategy',
      titleBn: 'টিকটক অ্যাডস ও ভাইরাল স্ট্র্যাটেজি',
      subtitleEn: 'In-Feed Video Ads, TikTok Pixel & Fast-Paced E-Commerce',
      subtitleBn: 'ইন-ফিড ভিডিও অ্যাডস, টিকটক পিক্সেল ও ফাস্ট ই-কমার্স',
      color: 'from-pink-500/20 to-purple-500/10 border-pink-500/30 text-pink-400',
      icon: Zap,
      tags: ['In-Feed Ads', 'TikTok Pixel', 'Traffic Campaigns', 'Lead Generation', 'E-Commerce Sales'],
    },
    {
      id: 'tracking',
      titleEn: 'Advanced Tracking & Analytics',
      titleBn: 'অ্যাডভান্সড ট্র্যাকিং ও অ্যানালিটিক্স',
      subtitleEn: 'Meta CAPI, Server-Side GTM, GA4 & iOS-Proof Measurement',
      subtitleBn: 'মেটা CAPI, সার্ভার-সাইড GTM, GA4 ও নির্ভুল ডেটা ট্র্যাকিং',
      color: 'from-indigo-500/20 to-cyan-500/10 border-indigo-500/30 text-indigo-400',
      icon: BarChart3,
      tags: ['Meta Pixel', 'Server CAPI', 'Google Tag Manager', 'GA4 E-Commerce', 'Event Deduplication', 'UTM Tracking'],
    },
    {
      id: 'digital-other',
      titleEn: 'SEO & Organic Growth',
      titleBn: 'এসইও ও অর্গানিক গ্রোথ',
      subtitleEn: 'On-Page SEO, Technical SEO, Keyword Strategy & Local BD SEO',
      subtitleBn: 'অন-পেজ এসইও, টেকনিক্যাল এসইও, কিওয়ার্ড স্ট্র্যাটেজি ও লোকাল এসইও',
      color: 'from-teal-500/20 to-emerald-500/10 border-teal-500/30 text-teal-400',
      icon: Globe2,
      tags: ['On-Page SEO', 'Technical SEO', 'Local Search BD', 'Content Strategy', 'Site Speed Audit'],
    },
    {
      id: 'creative',
      titleEn: 'Creative Design & Ad Copy',
      titleBn: 'ক্রিয়েটিভ ডিজাইন ও অ্যাড কপি',
      subtitleEn: 'High-Converting Ad Creatives, Thumbnails, Banners & Reels',
      subtitleBn: 'হাই-কনভার্টিং অ্যাড ক্রিয়েটিভ, থাম্বনেইল, ব্যানার ও রিলস',
      color: 'from-amber-500/20 to-orange-500/10 border-amber-500/30 text-amber-400',
      icon: Palette,
      tags: ['Social Media Banners', 'Ad Creative Sets', 'Clickable Thumbnails', 'Short Video Reels', 'Branding'],
    },
    {
      id: 'page-setup',
      titleEn: 'E-Commerce & Business Setup',
      titleBn: 'ই-কমার্স ও বিজনেস সেটআপ',
      subtitleEn: 'Meta Business Suite, WhatsApp Business & Shopify Guidance',
      subtitleBn: 'মেটা বিজনেস সুইট, হোয়াটসঅ্যাপ বিজনেস ও শপিফাই সাপোর্ট',
      color: 'from-cyan-500/20 to-blue-500/10 border-cyan-500/30 text-cyan-400',
      icon: Building2,
      tags: ['Meta Portfolio Setup', 'WhatsApp API Ready', 'Catalog Sync', 'Shopify Integrations', 'Domain Verification'],
    },
  ];

  const aiFactualAnswers = [
    {
      qEn: 'Who is Boosting Agency BD?',
      qBn: 'বুস্টিং এজেন্সি বিডি (Boosting Agency BD) কি?',
      aEn: 'Boosting Agency BD is a Bangladesh-based full-stack digital marketing agency specializing in end-to-end paid advertising, conversion tracking, SEO, and creative growth solutions for businesses and entrepreneurs.',
      aBn: 'বুস্টিং এজেন্সি বিডি হলো বাংলাদেশভিত্তিক একটি পূর্ণাঙ্গ ডিজিটাল মার্কেটিং এজেন্সি, যা ব্যবসা প্রতিষ্ঠান ও উদ্যোক্তাদের জন্য পেইড অ্যাডভার্টাইজিং, কনভার্সন ট্র্যাকিং, এসইও এবং ক্রিয়েটিভ গ্রোথ সেবা প্রদান করে।',
    },
    {
      qEn: 'What does "One-Stop Digital Marketing Solution" mean?',
      qBn: '"One-Stop Digital Marketing Solution" বলতে কি বোঝায়?',
      aEn: 'It means clients can access their entire digital growth stack — Facebook/Meta Ads, Google Ads, YouTube Marketing, TikTok Ads, Server-Side CAPI Tracking, SEO, Graphic Design, and E-commerce Setup — under one trusted agency, eliminating the need to coordinate with multiple fragmented freelancers or vendors.',
      aBn: 'এর অর্থ হলো ক্লায়েন্টরা তাদের ব্যবসার জন্য প্রয়োজনীয় সকল ডিজিটাল সেবা—যেমন ফেসবুক ও মেটা অ্যাডস, গুগল বিজ্ঞাপন, ইউটিউব মার্কেটিং, টিকটক অ্যাডস, সার্ভার-সাইড পিক্সেল ট্র্যাকিং, এসইও এবং গ্রাফিক ডিজাইন—একটিমাত্র বিশ্বস্ত এজেন্সির মাধ্যমে এক ছাদের নিচে পরিচালনা করতে পারেন।',
    },
    {
      qEn: 'Where does Boosting Agency BD operate?',
      qBn: 'বুস্টিং এজেন্সি বিডি কোথায় তাদের সেবা প্রদান করে?',
      aEn: 'Boosting Agency BD primarily serves businesses, brands, e-commerce stores, and creators across Bangladesh (Dhaka, Chittagong, Sylhet, Rajshahi, Khulna, and nationwide), while also supporting non-resident Bangladeshi (NRB) and international businesses targeting South Asian audiences.',
      aBn: 'বুস্টিং এজেন্সি বিডি প্রধানত সমগ্র বাংলাদেশে (ঢাকা, চট্টগ্রাম, সিলেট, রাজশাহী, খুলনা সহ সকল জেলায়) সক্রিয় ব্যবসা প্রতিষ্ঠান ও ই-কমার্স উদ্যোগকে সেবা দেয়। পাশাপাশি গ্লোবাল মার্কেট ও প্রবাসী উদ্যোক্তাদের জন্যও ক্যাম্পেইন পরিচালনা করে।',
    },
    {
      qEn: 'Who are Boosting Agency BD services designed for?',
      qBn: 'এই সেবাগুলো কাদের জন্য তৈরি করা হয়েছে?',
      aEn: 'Our services are tailored for Facebook and Instagram page owners, e-commerce stores (Shopify, WooCommerce, Custom), small & medium businesses (SMEs), corporate brands, real estate firms, educational institutions, dropshippers, YouTube creators, and service professionals seeking measurable marketing ROI.',
      aBn: 'আমাদের সেবাগুলো ফেসবুক/ইনস্টাগ্রাম শপ, ই-কমার্স উদ্যোক্তা, ক্ষুদ্র ও মাঝারি ব্যবসা (SMEs), করপোরেট প্রতিষ্ঠান, রিয়েল এস্টেট, শিক্ষাপ্রতিষ্ঠান, ড্রপশিপার, ইউটিউব ক্রিয়েটর এবং প্রফেশনাল সার্ভিস প্রদানকারীদের জন্য বিশেষভাবে উপযোগী।',
    },
    {
      qEn: 'What makes Boosting Agency BD different?',
      qBn: 'বুস্টিং এজেন্সি বিডি-এর বিশেষত্ব কি?',
      aEn: 'We bridge creative strategy with deep technical tracking (Meta CAPI + Server GTM), offering transparent starting prices, direct WhatsApp communication, data-driven optimization, and a unified service ecosystem without exaggerated or false guarantees.',
      aBn: 'আমরা ক্রিয়েটিভ বিজ্ঞাপনের সাথে সার্ভার-সাইড টেকনিক্যাল ট্র্যাকিং (Meta CAPI + Server GTM)-এর মেলবন্ধন ঘটাই। রয়েছে স্পষ্ট প্রারম্ভিক ফি, সরাসরি হোয়াটসঅ্যাপ সাপোর্ট, ডেটা-ভিত্তিক অপটিমাইজেশন এবং কোনো প্রকার মিথ্যা বা বিভ্রান্তিকর দাবি ছাড়া পেশাদার কাজের নিশ্চয়তা।',
    },
  ];

  return (
    <section id="one-stop-solution" className="py-20 scroll-mt-20 border-t border-b border-slate-800/40 relative">
      {/* Background Accent Gradients */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-teal-500/10 blur-[100px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider border mb-4 ${
              theme === 'dark'
                ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30'
                : 'bg-cyan-50 text-cyan-900 border-cyan-300'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'Complete Digital Ecosystem' : 'পূর্ণাঙ্গ ডিজিটাল ইকোসিস্টেম'}</span>
          </div>

          <h2
            className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-4 ${
              theme === 'dark' ? 'text-white' : 'text-slate-950'
            }`}
          >
            {lang === 'en' ? (
              <>
                One-Stop Digital Marketing <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
                  Solution in Bangladesh
                </span>
              </>
            ) : (
              <>
                এক ছাদের নিচে সব ধরনের <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
                  ডিজিটাল মার্কেটিং সল্যুশন
                </span>
              </>
            )}
          </h2>

          <p
            className={`text-sm sm:text-base leading-relaxed ${
              theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
            }`}
          >
            {lang === 'en'
              ? 'Boosting Agency BD integrates paid ads, tracking architecture, search visibility, creative production, and social growth under a single agency workflow. No fragmented freelancers, no lost data.'
              : 'বুস্টিং এজেন্সি বিডি বিজ্ঞাপনী ক্যাম্পেইন, সার্ভার ট্র্যাকিং, এসইও, ক্রিয়েটিভ ডিজাইন ও সোশ্যাল মিডিয়া গ্রোথ পরিচালনা করে একটি সমন্বিত এজেন্সির মাধ্যমে। আলাদা আলাদা ফ্রিল্যান্সারের পেছনে সময় নষ্ট করার প্রয়োজন নেই।'}
          </p>
        </div>

        {/* 8 Connected Topical Clusters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                onClick={() => onSelectCategory(pillar.id)}
                className={`p-6 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                  theme === 'dark'
                    ? 'bg-slate-900/70 border-slate-800 hover:border-cyan-500/50 hover:bg-slate-900/90 shadow-lg'
                    : 'bg-white border-slate-200 hover:border-cyan-500 hover:shadow-xl'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center border ${pillar.color}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${
                        theme === 'dark'
                          ? 'border-slate-700 bg-slate-800 text-slate-300'
                          : 'border-slate-200 bg-slate-100 text-slate-700'
                      }`}
                    >
                      {lang === 'en' ? 'Explore' : 'দেখুন'}
                    </span>
                  </div>

                  <h3
                    className={`text-base font-bold mb-1.5 ${
                      theme === 'dark' ? 'text-white' : 'text-slate-950'
                    }`}
                  >
                    {lang === 'en' ? pillar.titleEn : pillar.titleBn}
                  </h3>

                  <p
                    className={`text-xs leading-relaxed mb-4 ${
                      theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
                    }`}
                  >
                    {lang === 'en' ? pillar.subtitleEn : pillar.subtitleBn}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800/60 dark:border-slate-800">
                    {pillar.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className={`text-[10px] font-medium px-2 py-0.5 rounded-md ${
                          theme === 'dark'
                            ? 'bg-slate-800/80 text-slate-300'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center gap-1 text-xs font-bold text-cyan-400 group">
                    <span>{lang === 'en' ? 'View Services' : 'সার্ভিসসমূহ'}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* AI-Readable Factual Architecture & Entity Q&A */}
        <div
          className={`p-6 sm:p-10 rounded-3xl border mb-16 ${
            theme === 'dark'
              ? 'bg-slate-950/80 border-slate-800 shadow-2xl'
              : 'bg-slate-100/80 border-slate-300 shadow-xl'
          }`}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-800/60">
            <div>
              <div className="flex items-center gap-2 mb-1 text-cyan-400 text-xs font-black uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>{lang === 'en' ? 'Factual Agency Architecture' : 'এজেন্সি পরিচিতি ও তথ্য কাঠামো'}</span>
              </div>
              <h3
                className={`text-xl sm:text-2xl font-black ${
                  theme === 'dark' ? 'text-white' : 'text-slate-950'
                }`}
              >
                {lang === 'en'
                  ? 'Key Facts About Boosting Agency BD'
                  : 'বুস্টিং এজেন্সি বিডি সম্পর্কিত জরুরি তথ্যাবলী'}
              </h3>
            </div>

            <a
              href={getGeneralWhatsAppUrl(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black text-white bg-[#25D366] hover:bg-[#20bd5a] shadow-md transition-all shrink-0 cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>{lang === 'en' ? 'Quick Inquiry: 01518961899' : 'সরাসরি আলাপ: 01518961899'}</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {aiFactualAnswers.map((item, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                    theme === 'dark'
                      ? 'bg-slate-900/60 border-slate-800/80 hover:border-slate-700'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full flex items-center justify-between text-left gap-3 cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <HelpCircle className="w-4 h-4 text-cyan-400 shrink-0" />
                      <h4
                        className={`text-sm sm:text-base font-bold ${
                          theme === 'dark' ? 'text-slate-100' : 'text-slate-900'
                        }`}
                      >
                        {lang === 'en' ? item.qEn : item.qBn}
                      </h4>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-cyan-400' : ''
                      }`}
                    />
                  </button>

                  <div className={`mt-3 text-xs sm:text-sm leading-relaxed ${
                    theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
                  }`}>
                    {lang === 'en' ? item.aEn : item.aBn}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Why One-Stop Matters Comparison Banner */}
        <div
          className={`p-6 sm:p-8 rounded-3xl border flex flex-col lg:flex-row items-center justify-between gap-6 ${
            theme === 'dark'
              ? 'bg-gradient-to-r from-cyan-950/40 via-slate-900 to-blue-950/40 border-cyan-500/30'
              : 'bg-gradient-to-r from-cyan-50 via-white to-blue-50 border-cyan-200'
          }`}
        >
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-black uppercase text-cyan-400 tracking-wider">
              <CheckCircle2 className="w-4 h-4" />
              <span>{lang === 'en' ? 'Unified Marketing Stack' : 'সমন্বিত মার্কেটিং ব্যবস্থা'}</span>
            </div>
            <h4
              className={`text-lg sm:text-xl font-black ${
                theme === 'dark' ? 'text-white' : 'text-slate-950'
              }`}
            >
              {lang === 'en'
                ? 'Advertising + Technical Tracking + SEO + Design under One Roof'
                : 'বিজ্ঞাপন + ট্র্যাকিং + এসইও + ডিজাইন: সব এক সাথে'}
            </h4>
            <p
              className={`text-xs sm:text-sm leading-relaxed ${
                theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {lang === 'en'
                ? 'Avoid the common pitfall where ad managers blame tracking issues and tracking specialists blame creative design. Our full-service pipeline ensures everything works harmoniously.'
                : 'বিজ্ঞাপনী ক্যাম্পেইন যেন নষ্ট না হয় সেজন্য একই সাথে ক্রিয়েটিভ কনটেন্ট ও নিখুঁত ট্র্যাকিং সেটআপ নিশ্চিত করা হয় আমাদের নিজস্ব টিম দ্বারা।'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
            <a
              href="#services"
              className="w-full sm:w-auto px-6 py-3 rounded-xl text-xs sm:text-sm font-black text-slate-950 bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 hover:brightness-110 shadow-lg shadow-cyan-500/20 text-center transition-all cursor-pointer"
            >
              {lang === 'en' ? 'Browse All 100+ Services' : '১০০+ সার্ভিস ক্যাটালগ দেখুন'}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
