import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Language, Theme } from '../types';
import { faqs } from '../data/faqs';
import { translations } from '../data/translations';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';
import {
  ChevronDown,
  HelpCircle,
  MessageCircle,
  Sparkles,
  ShieldCheck,
  Search,
} from 'lucide-react';

interface FAQSectionProps {
  lang: Language;
  theme: Theme;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ lang, theme }) => {
  const t = translations[lang];
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', labelEn: 'All FAQs', labelBn: 'সকল প্রশ্ন' },
    { id: 'advertising', labelEn: 'Boosting & Ads', labelBn: 'বুস্টিং ও অ্যাডস' },
    { id: 'pricing', labelEn: 'Pricing & Budget', labelBn: 'মূল্য ও বাজেট' },
    { id: 'tracking', labelEn: 'Tracking & Pixel', labelBn: 'ট্র্যাকিং ও পিক্সেল' },
    { id: 'refund', labelEn: 'Refunds & Guarantees', labelBn: 'রিফান্ড ও পলিসি' },
    { id: 'general', labelEn: 'General & Support', labelBn: 'সাধারণ তথ্য' },
  ];

  const filteredFaqs = faqs.filter((faq) => {
    if (activeCategory !== 'all' && faq.category !== activeCategory) {
      return false;
    }
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      const matchQ = faq.question.toLowerCase().includes(q) || faq.questionBn.toLowerCase().includes(q);
      const matchA = faq.answer.toLowerCase().includes(q) || faq.answerBn.toLowerCase().includes(q);
      return matchQ || matchA;
    }
    return true;
  });

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <section id="faq" className="py-16 scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.4 }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <div
            className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold border mb-3 ${
              theme === 'dark'
                ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40'
                : 'bg-cyan-100 text-cyan-900 border-cyan-300'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'Frequently Asked Questions' : 'সাধারণ প্রশ্নোত্তর'}</span>
          </div>
          <h2
            className={`text-2xl sm:text-4xl font-black tracking-tight mb-3 ${
              theme === 'dark' ? 'text-white' : 'text-slate-950'
            }`}
          >
            {lang === 'en'
              ? 'Got Questions? We Have Answers.'
              : 'কোনো প্রশ্ন আছে? জেনে নিন বিস্তারিত।'}
          </h2>
          <p
            className={`text-sm sm:text-base font-medium ${
              theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            {lang === 'en'
              ? 'Find quick answers regarding our service rates, ad spend management, tracking solutions, and refund terms.'
              : 'আমাদের সার্ভিস ফি, অ্যাড স্পেন্ড পলিসি, ট্র্যাকিং সেটআপ ও রিফান্ড সংক্রান্ত যাবতীয় তথ্যের উত্তর।'}
          </p>
        </motion.div>

        {/* Category Pills & Search */}
        <div className="space-y-4 mb-8">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-cyan-400 text-slate-950 shadow-md font-black ring-1 ring-cyan-300'
                    : theme === 'dark'
                    ? 'bg-slate-900/90 border border-slate-700 text-slate-200 hover:border-slate-500 hover:text-white'
                    : 'bg-white border border-slate-300 text-slate-800 hover:border-slate-400 shadow-sm'
                }`}
              >
                {lang === 'en' ? cat.labelEn : cat.labelBn}
              </motion.button>
            ))}
          </div>

          <div className="relative max-w-md mx-auto">
            <Search
              className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${
                theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
              }`}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'en' ? 'Search in questions...' : 'প্রশ্ন বা উত্তরে খুঁজুন...'}
              className={`w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-xl border outline-none font-medium transition-all ${
                theme === 'dark'
                  ? 'bg-slate-900 border-slate-700 text-white placeholder:text-slate-400 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400'
                  : 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 shadow-sm'
              }`}
            />
          </div>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openFaqId === faq.id;
            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ duration: 0.3, delay: Math.min(idx * 0.04, 0.25) }}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-cyan-500/60 shadow-lg ring-1 ring-cyan-500/30'
                    : theme === 'dark'
                    ? 'border-slate-700/80 hover:border-slate-600'
                    : 'border-slate-200 hover:border-slate-300 shadow-sm'
                } ${
                  theme === 'dark'
                    ? 'bg-[#0b1120]'
                    : 'bg-white'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={isOpen}
                  className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 transition-colors cursor-pointer"
                >
                  <span
                    className={`text-sm sm:text-base font-black leading-snug ${
                      isOpen
                        ? 'text-cyan-400'
                        : theme === 'dark'
                        ? 'text-white'
                        : 'text-slate-950'
                    }`}
                  >
                    {lang === 'en' ? faq.question : faq.questionBn}
                  </span>
                  <div
                    className={`p-1 rounded-lg shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-cyan-400' : theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
                    }`}
                  >
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div
                        className={`px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm leading-relaxed border-t font-medium ${
                          theme === 'dark'
                            ? 'border-slate-800/80 text-slate-200'
                            : 'border-slate-100 text-slate-700'
                        }`}
                      >
                        <p>{lang === 'en' ? faq.answer : faq.answerBn}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}

          {filteredFaqs.length === 0 && (
            <div
              className={`text-center py-10 text-sm font-semibold ${
                theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              {lang === 'en' ? 'No FAQs match your search.' : 'কোনো প্রশ্নোত্তর পাওয়া যায়নি।'}
            </div>
          )}
        </div>

        {/* Still Have Questions CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className={`mt-10 p-6 rounded-3xl border text-center flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl ${
            theme === 'dark'
              ? 'bg-slate-900/90 border-slate-700'
              : 'bg-slate-50 border-slate-300 shadow-slate-200'
          }`}
        >
          <div className="text-left sm:text-left">
            <h4
              className={`text-base font-black ${
                theme === 'dark' ? 'text-white' : 'text-slate-950'
              }`}
            >
              {lang === 'en'
                ? 'Still have questions or need custom consultancy?'
                : 'আপনার কি আরও প্রশ্ন আছে বা পরামর্শ প্রয়োজন?'}
            </h4>
            <p
              className={`text-xs font-semibold mt-0.5 ${
                theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {lang === 'en'
                ? 'Chat directly with our senior marketing consultants on WhatsApp.'
                : 'আমাদের সিনিয়র মার্কেটিং বিশেষজ্ঞদের সাথে সরাসরি হোয়াটসঅ্যাপে কথা বলুন।'}
            </p>
          </div>

          <motion.a
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.96 }}
            href={getGeneralWhatsAppUrl(lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-6 py-3 rounded-2xl text-xs sm:text-sm font-black text-slate-950 bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 hover:brightness-110 shadow-lg shadow-cyan-500/25 inline-flex items-center gap-2 transition-all cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 fill-slate-950 stroke-none" />
            <span>{t.nav.chatWhatsApp}</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};
