import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Language, Theme } from '../types';
import { translations } from '../data/translations';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';
import {
  Calculator,
  DollarSign,
  TrendingUp,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Percent,
} from 'lucide-react';

interface BudgetCalculatorProps {
  lang: Language;
  theme: Theme;
}

export const BudgetCalculator: React.FC<BudgetCalculatorProps> = ({ lang, theme }) => {
  const [platform, setPlatform] = useState<'meta' | 'google' | 'youtube' | 'tiktok'>('meta');
  const [currencyMode, setCurrencyMode] = useState<'USD' | 'BDT'>('USD');
  const [budgetAmount, setBudgetAmount] = useState<number>(100);
  const [durationDays, setDurationDays] = useState<number>(7);

  // Conversion rate benchmark (approx 125 BDT per USD for international agency card processing)
  const EXCHANGE_RATE = 125;

  const usdValue = currencyMode === 'USD' ? budgetAmount : Math.round(budgetAmount / EXCHANGE_RATE);
  const bdtValue = currencyMode === 'BDT' ? budgetAmount : Math.round(budgetAmount * EXCHANGE_RATE);

  // Approximate industry delivery metrics
  const getMetrics = () => {
    switch (platform) {
      case 'meta':
        return {
          reachMin: Math.round(usdValue * 600),
          reachMax: Math.round(usdValue * 1400),
          impressionsMin: Math.round(usdValue * 1200),
          impressionsMax: Math.round(usdValue * 2800),
          dailySpend: Math.round(usdValue / Math.max(1, durationDays)),
          noteEn: 'Optimized for engagement, message conversations, or website traffic across BD.',
          noteBn: 'বাংলাদেশব্যাপী মেসেজ কনভার্সন, পোস্ট এনগেজমেন্ট ও ট্রাফিকের জন্য সর্বোত্তম।',
        };
      case 'google':
        return {
          reachMin: Math.round(usdValue * 100),
          reachMax: Math.round(usdValue * 300),
          impressionsMin: Math.round(usdValue * 800),
          impressionsMax: Math.round(usdValue * 2200),
          dailySpend: Math.round(usdValue / Math.max(1, durationDays)),
          noteEn: 'High-intent search keyword clicks & dynamic display remarketing.',
          noteBn: 'হাই-ইনটেন্ট গুগল সার্চ কিওয়ার্ড ও রিমার্কেটিংয়ের জন্য কার্যকর।',
        };
      case 'youtube':
        return {
          reachMin: Math.round(usdValue * 800),
          reachMax: Math.round(usdValue * 2500),
          impressionsMin: Math.round(usdValue * 1500),
          impressionsMax: Math.round(usdValue * 4500),
          dailySpend: Math.round(usdValue / Math.max(1, durationDays)),
          noteEn: 'In-stream video views, brand lift & channel subscriber traction.',
          noteBn: 'ইউটিউব ভিডিও ভিউ, ব্র্যান্ড এওয়ারনেস ও সাবস্ক্রাইবার বৃদ্ধির জন্য আদর্শ।',
        };
      case 'tiktok':
        return {
          reachMin: Math.round(usdValue * 900),
          reachMax: Math.round(usdValue * 3000),
          impressionsMin: Math.round(usdValue * 2000),
          impressionsMax: Math.round(usdValue * 6000),
          dailySpend: Math.round(usdValue / Math.max(1, durationDays)),
          noteEn: 'High-velocity short video impressions & youth demographic traction.',
          noteBn: 'তরুণ ক্রেতাদের কাছে দ্রুত ভাইরাল ভিডিও রিচ ও ই-কমার্স লিড জেনারেশন।',
        };
    }
  };

  const metrics = getMetrics();

  const handleWhatsAppQuote = () => {
    const text =
      lang === 'en'
        ? `Hello Boosting Agency BD, I used your Budget Estimator for ${platform.toUpperCase()} Ads with an estimated budget of $${usdValue} USD (${bdtValue.toLocaleString()} BDT) over ${durationDays} days. Please provide a detailed quote.`
        : `হ্যালো বুস্টিং এজেন্সি বিডি, আমি আপনাদের বাজেট ক্যালকুলেটর থেকে ${platform.toUpperCase()} বিজ্ঞাপনের জন্য $${usdValue} USD (${bdtValue.toLocaleString()} BDT) বাজেট নির্ধারণ করেছি (${durationDays} দিন)। বিস্তারিত কোটেশন ও পরিকল্পনা জানতে চাই।`;
    const url = `https://wa.me/8801518961899?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="budget-calculator" className="py-16 scroll-mt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
          className={`rounded-3xl p-6 sm:p-10 border shadow-2xl ${
            theme === 'dark'
              ? 'bg-gradient-to-b from-[#0b1120] to-[#070b14] border-slate-700/80'
              : 'bg-white border-slate-200 shadow-slate-200'
          }`}
        >
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border mb-3 ${
                theme === 'dark'
                  ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40'
                  : 'bg-cyan-100 text-cyan-900 border-cyan-300'
              }`}
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'Interactive Ad Estimator' : 'ইন্টারেক্টিভ বাজেট ক্যালকুলেটর'}</span>
            </div>
            <h2
              className={`text-2xl sm:text-3xl font-black tracking-tight mb-2 ${
                theme === 'dark' ? 'text-white' : 'text-slate-950'
              }`}
            >
              {lang === 'en' ? 'Estimate Your Ad Campaign Reach' : 'আপনার বিজ্ঞাপনী বাজেটের সম্ভাব্য ফলাফল দেখুন'}
            </h2>
            <p
              className={`text-xs sm:text-sm font-medium ${
                theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {lang === 'en'
                ? 'Select platform, enter your preferred budget, and see estimated reach, daily breakdown, and local BDT conversion.'
                : 'প্ল্যাটফর্ম বেছে নিয়ে বাজেট সিলেক্ট করুন এবং সম্ভাব্য রিচ, ইমপ্রেশন ও টাকার হিসাব এক নজরে দেখুন।'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Input Controls Column (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              {/* Platform Selector */}
              <div>
                <label
                  className={`text-xs font-black uppercase tracking-wider block mb-2 ${
                    theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
                  }`}
                >
                  {lang === 'en' ? 'Select Advertising Platform' : 'বিজ্ঞাপনী প্ল্যাটফর্ম নির্বাচন করুন'}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'meta', name: 'Meta (FB & IG)' },
                    { id: 'google', name: 'Google Ads' },
                    { id: 'youtube', name: 'YouTube' },
                    { id: 'tiktok', name: 'TikTok Ads' },
                  ].map((p) => (
                    <motion.button
                      key={p.id}
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setPlatform(p.id as any)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        platform === p.id
                          ? theme === 'dark'
                            ? 'border-cyan-400 bg-cyan-500/25 text-cyan-200 ring-2 ring-cyan-400/50 font-black'
                            : 'border-cyan-600 bg-cyan-100 text-cyan-950 ring-2 ring-cyan-500/40 font-black'
                          : theme === 'dark'
                          ? 'border-slate-700 bg-slate-900/90 text-slate-300 hover:border-slate-600 hover:text-white'
                          : 'border-slate-300 bg-slate-50 text-slate-800 hover:border-slate-400'
                      }`}
                    >
                      {p.name}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Currency Mode & Amount */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    className={`text-xs font-black uppercase tracking-wider ${
                      theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
                    }`}
                  >
                    {lang === 'en' ? 'Estimated Ad Budget' : 'বিজ্ঞাপনী বাজেট'}
                  </label>
                  <div className="flex items-center gap-1.5 text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => {
                        setCurrencyMode('USD');
                        setBudgetAmount(100);
                      }}
                      className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                        currencyMode === 'USD'
                          ? 'bg-cyan-400 text-slate-950 font-black'
                          : theme === 'dark'
                          ? 'text-slate-300 hover:text-white bg-slate-800'
                          : 'text-slate-700 hover:text-slate-950 bg-slate-100'
                      }`}
                    >
                      USD ($)
                    </button>
                    <span className="text-slate-500">|</span>
                    <button
                      type="button"
                      onClick={() => {
                        setCurrencyMode('BDT');
                        setBudgetAmount(12500);
                      }}
                      className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                        currencyMode === 'BDT'
                          ? 'bg-cyan-400 text-slate-950 font-black'
                          : theme === 'dark'
                          ? 'text-slate-300 hover:text-white bg-slate-800'
                          : 'text-slate-700 hover:text-slate-950 bg-slate-100'
                      }`}
                    >
                      BDT (৳)
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min={currencyMode === 'USD' ? 20 : 2500}
                    max={currencyMode === 'USD' ? 1000 : 125000}
                    step={currencyMode === 'USD' ? 10 : 1250}
                    value={budgetAmount}
                    onChange={(e) => setBudgetAmount(Number(e.target.value))}
                    className="w-full accent-cyan-400 h-2 bg-slate-700 rounded-lg cursor-pointer"
                  />
                  <div
                    className={`shrink-0 px-4 py-2 rounded-xl text-base font-black border ${
                      theme === 'dark'
                        ? 'bg-slate-900 border-slate-700 text-cyan-300'
                        : 'bg-slate-50 border-slate-300 text-cyan-800'
                    }`}
                  >
                    {currencyMode === 'USD' ? `$${budgetAmount}` : `৳${budgetAmount.toLocaleString()}`}
                  </div>
                </div>
              </div>

              {/* Campaign Duration Days */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    className={`text-xs font-black uppercase tracking-wider ${
                      theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
                    }`}
                  >
                    {lang === 'en' ? 'Campaign Duration' : 'ক্যাম্পেইনের সময়সীমা'}
                  </label>
                  <span className="text-xs font-black text-cyan-400">{durationDays} Days</span>
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                  {[3, 5, 7, 10, 15, 30].map((days) => (
                    <motion.button
                      key={days}
                      type="button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setDurationDays(days)}
                      className={`py-2 rounded-xl text-xs border transition-all cursor-pointer ${
                        durationDays === days
                          ? theme === 'dark'
                            ? 'border-cyan-400 bg-cyan-500/25 text-cyan-200 ring-2 ring-cyan-400/50 font-black'
                            : 'border-cyan-600 bg-cyan-100 text-cyan-950 ring-2 ring-cyan-500/40 font-black'
                          : theme === 'dark'
                          ? 'border-slate-700 bg-slate-900/90 text-slate-300 hover:border-slate-600'
                          : 'border-slate-300 bg-slate-50 text-slate-700 hover:border-slate-400 font-semibold'
                      }`}
                    >
                      {days} {lang === 'en' ? 'Days' : 'দিন'}
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>

            {/* Output Metric Card Column (5 cols) */}
            <div className="lg:col-span-5">
              <div
                className={`p-6 rounded-2xl border relative overflow-hidden ${
                  theme === 'dark'
                    ? 'bg-gradient-to-b from-cyan-950/40 to-slate-900 border-cyan-500/40 shadow-xl'
                    : 'bg-gradient-to-b from-cyan-50 to-white border-cyan-300 shadow-lg'
                }`}
              >
                <div className="text-xs font-black text-cyan-400 uppercase tracking-wider mb-4 flex items-center justify-between">
                  <span className={theme === 'dark' ? 'text-cyan-300' : 'text-cyan-900'}>
                    {lang === 'en' ? 'Estimated Results' : 'সম্ভাব্য ফলাফল'}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-cyan-400/20 text-[10px] font-black border border-cyan-400/30">
                    {platform.toUpperCase()}
                  </span>
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <div
                      className={`text-xs font-bold ${
                        theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
                      }`}
                    >
                      {lang === 'en' ? 'Estimated Audience Reach' : 'সম্ভাব্য অডিয়েন্স রিচ'}
                    </div>
                    <div className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400">
                      {metrics.reachMin.toLocaleString()} – {metrics.reachMax.toLocaleString()}
                    </div>
                  </div>

                  <div>
                    <div
                      className={`text-xs font-bold ${
                        theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
                      }`}
                    >
                      {lang === 'en' ? 'Estimated Impressions / Views' : 'সম্ভাব্য ইমপ্রেশন / ভিউ'}
                    </div>
                    <div
                      className={`text-lg font-black ${
                        theme === 'dark' ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {metrics.impressionsMin.toLocaleString()} – {metrics.impressionsMax.toLocaleString()}
                    </div>
                  </div>

                  <div
                    className={`pt-3 border-t flex items-center justify-between text-xs font-semibold ${
                      theme === 'dark' ? 'border-slate-800' : 'border-slate-200'
                    }`}
                  >
                    <span className={theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}>
                      {lang === 'en' ? 'Avg. Daily Ad Spend:' : 'দৈনিক বিজ্ঞাপনী খরচ:'}
                    </span>
                    <span className="font-black text-cyan-400">
                      ${metrics.dailySpend}/day (৳{Math.round(metrics.dailySpend * EXCHANGE_RATE)}/day)
                    </span>
                  </div>
                </div>

                <p
                  className={`text-[11px] font-medium leading-relaxed mb-5 ${
                    theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {lang === 'en' ? metrics.noteEn : metrics.noteBn}
                </p>

                <motion.button
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={handleWhatsAppQuote}
                  className="w-full py-3 rounded-xl text-xs sm:text-sm font-black text-white bg-[#25D366] hover:bg-[#20bd5a] shadow-lg shadow-[#25D366]/25 flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>{lang === 'en' ? 'Get WhatsApp Quotation' : 'হোয়াটসঅ্যাপে কোটেশন নিন'}</span>
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
