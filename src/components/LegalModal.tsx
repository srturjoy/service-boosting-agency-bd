import React from 'react';
import { motion } from 'motion/react';
import { Language, Theme } from '../types';
import { translations } from '../data/translations';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';
import { useModalHistory } from '../hooks/useModalHistory';
import {
  X,
  Shield,
  FileText,
  DollarSign,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
} from 'lucide-react';

interface LegalModalProps {
  type: 'terms' | 'refund' | 'finance' | null;
  onClose: () => void;
  lang: Language;
  theme: Theme;
}

export const LegalModal: React.FC<LegalModalProps> = ({
  type,
  onClose,
  lang,
  theme,
}) => {
  const { handleClose } = useModalHistory('legal-modal', Boolean(type), onClose);

  if (!type) return null;

  const t = translations[lang];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={handleClose}
      className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 20 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-3xl rounded-2xl sm:rounded-3xl border shadow-2xl overflow-hidden my-8 ${
          theme === 'dark'
            ? 'bg-[#0b1120] border-slate-700 text-slate-100'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        {/* Header */}
        <div
          className={`relative p-5 sm:p-8 border-b flex items-center justify-between gap-3 ${
            theme === 'dark'
              ? 'border-slate-800 bg-gradient-to-r from-cyan-500/10 via-slate-900/60 to-blue-500/10'
              : 'border-slate-200 bg-gradient-to-r from-cyan-50 via-white to-blue-50'
          }`}
        >
          <div className="flex items-center gap-3 pr-2">
            <div
              className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center border shrink-0 ${
                theme === 'dark'
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                  : 'bg-cyan-100 text-cyan-900 border-cyan-300'
              }`}
            >
              {type === 'terms' && <Shield className="w-5 h-5" />}
              {type === 'refund' && <FileText className="w-5 h-5" />}
              {type === 'finance' && <DollarSign className="w-5 h-5" />}
            </div>
            <div>
              <h2
                className={`text-lg sm:text-2xl font-black tracking-tight ${
                  theme === 'dark' ? 'text-white' : 'text-slate-950'
                }`}
              >
                {type === 'terms' && (lang === 'en' ? 'Terms & Conditions' : 'সাধারণ শর্তাবলী')}
                {type === 'refund' && (lang === 'en' ? 'Refund Policy' : 'রিফান্ড ও ক্যান্সেলেশন পলিসি')}
                {type === 'finance' && (lang === 'en' ? 'Finance & Payment Terms' : 'আর্থিক ও পেমেন্ট নীতিমালা')}
              </h2>
              <p
                className={`text-[11px] sm:text-xs font-semibold ${
                  theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {lang === 'en' ? 'Boosting Agency BD — Official Policy' : 'বুস্টিং এজেন্সি বিডি — অফিসিয়াল নীতিমালা'}
              </p>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            title="Close modal"
            className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full border flex items-center justify-center shadow-lg transition-all shrink-0 cursor-pointer ${
              theme === 'dark'
                ? 'border-slate-600 bg-slate-800/90 text-slate-100 hover:text-white hover:bg-slate-700 hover:border-cyan-400'
                : 'border-slate-300 bg-white/95 text-slate-800 hover:text-black hover:bg-slate-100 hover:border-slate-400 shadow-slate-300'
            }`}
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5]" />
          </motion.button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[65vh] overflow-y-auto text-xs sm:text-sm leading-relaxed">
          {/* TERMS & CONDITIONS CONTENT */}
          {type === 'terms' && (
            <div className="space-y-4">
              <div
                className={`p-4 rounded-xl border ${
                  theme === 'dark'
                    ? 'border-cyan-500/40 bg-cyan-950/40'
                    : 'border-cyan-200 bg-cyan-50/70'
                }`}
              >
                <h4
                  className={`font-black mb-1 ${
                    theme === 'dark' ? 'text-cyan-300' : 'text-cyan-950'
                  }`}
                >
                  {lang === 'en' ? '1. Scope of Service & Pricing Estimates' : '১. সেবার পরিধি ও প্রারম্ভিক মূল্য'}
                </h4>
                <p
                  className={`font-medium ${
                    theme === 'dark' ? 'text-slate-200' : 'text-slate-800'
                  }`}
                >
                  {lang === 'en'
                    ? 'All service fees shown on this portal represent baseline starting prices for standard campaign configuration. The final contract fee depends on campaign duration, targeting complexity, creative asset requirements, ad account health, and custom tracking scope.'
                    : 'এই ওয়েবসাইটে প্রদর্শিত সকল মূল্য হল প্রারম্ভিক সার্ভিস ফি। প্রজেক্টের কাজের পরিধি, ক্যাম্পেইনের সময়সীমা, অডিয়েন্স টার্গেটিংয়ের জটিলতা ও টেকনিক্যাল ট্র্যাকিং রিকয়ারমেন্টের উপর ভিত্তি করে চূড়ান্ত কোটেশন নির্ধারিত হয়।'}
                </p>
              </div>

              <div
                className={`p-4 rounded-xl border ${
                  theme === 'dark'
                    ? 'border-slate-700/80 bg-slate-900/60'
                    : 'border-slate-300 bg-slate-50'
                }`}
              >
                <h4
                  className={`font-black mb-1 ${
                    theme === 'dark' ? 'text-white' : 'text-slate-950'
                  }`}
                >
                  {lang === 'en' ? '2. Separation of Ad Spend vs. Agency Service Fee' : '২. বিজ্ঞাপনী ডলার ও সার্ভিস চার্জের পৃথকীকরণ'}
                </h4>
                <p
                  className={`font-medium ${
                    theme === 'dark' ? 'text-slate-200' : 'text-slate-700'
                  }`}
                >
                  {lang === 'en'
                    ? 'Unless explicitly included in a comprehensive custom contract, third-party platform ad spend (Meta, Google, TikTok, YouTube) is separate from agency management and strategy fees. Ad spend is consumed directly by platform ad networks.'
                    : 'সুনির্দিষ্ট লিখিত চুক্তি বা কাস্টম প্যাকেজ ছাড়া বিজ্ঞাপনী প্ল্যাটফর্মের ডলার খরচ (মেটা, গুগল, টিকটক) এবং এজেন্সির সার্ভিস চার্জ সম্পূর্ণ আলাদা।'}
                </p>
              </div>

              <div
                className={`p-4 rounded-xl border ${
                  theme === 'dark'
                    ? 'border-slate-700/80 bg-slate-900/60'
                    : 'border-slate-300 bg-slate-50'
                }`}
              >
                <h4
                  className={`font-black mb-1 ${
                    theme === 'dark' ? 'text-white' : 'text-slate-950'
                  }`}
                >
                  {lang === 'en' ? '3. Results & Sales Disclaimer' : '৩. বিক্রয় ও রেজাল্ট সংক্রান্ত তথ্য'}
                </h4>
                <p
                  className={`font-medium ${
                    theme === 'dark' ? 'text-slate-200' : 'text-slate-700'
                  }`}
                >
                  {lang === 'en'
                    ? 'Boosting Agency BD applies high-standard data-driven optimization and audience targeting. However, sales volume, return on ad spend (ROAS), and viral engagement depend on external client variables including product quality, product pricing competitiveness, customer support response time, product availability, and third-party platform algorithm fluctuations. Specific numerical sales guarantees are not provided.'
                    : 'আমরা সর্বোচ্চ পেশাদার সেটআপ, নির্ভুল অডিয়েন্স টার্গেটিং ও স্ট্র্যাটেজিক অপটিমাইজেশন নিশ্চিত করি। তবে সরাসরি বিক্রয় বা লাভজনকতা পণ্যের গুণগত মান, মূল্য প্রতিযোগিতা, পেজের রেসপন্স টাইম এবং প্ল্যাটফর্ম অ্যালগরিদমের উপর নির্ভরশীল হওয়ায় সুনির্দিষ্ট বিক্রয়ের কোনো অবাস্তব গ্যারান্টি দেওয়া হয় না।'}
                </p>
              </div>

              <div
                className={`p-4 rounded-xl border ${
                  theme === 'dark'
                    ? 'border-slate-700/80 bg-slate-900/60'
                    : 'border-slate-300 bg-slate-50'
                }`}
              >
                <h4
                  className={`font-black mb-1 ${
                    theme === 'dark' ? 'text-white' : 'text-slate-950'
                  }`}
                >
                  {lang === 'en' ? '4. Content Compliance & Policy' : '৪. কনটেন্ট ও বিজ্ঞাপনী নীতিমালা'}
                </h4>
                <p
                  className={`font-medium ${
                    theme === 'dark' ? 'text-slate-200' : 'text-slate-700'
                  }`}
                >
                  {lang === 'en'
                    ? 'Clients are responsible for ensuring their advertised products and materials comply with Meta Advertising Standards, Google Ads Policies, and local Bangladesh law. Prohibited products (counterfeits, restricted medical items, deceptive claims) cannot be boosted.'
                    : 'বিজ্ঞাপিত পণ্য ও কনটেন্ট মেটা ও গুগল বিজ্ঞাপনী পলিসি এবং দেশীয় আইনের সাথে সঙ্গতিপূর্ণ হতে হবে। নিষিদ্ধ বা বিভ্রান্তিকর পণ্যের ক্যাম্পেইন গ্রহণ করা হয় না।'}
                </p>
              </div>
            </div>
          )}

          {/* REFUND POLICY CONTENT */}
          {type === 'refund' && (
            <div className="space-y-4">
              <div
                className={`p-4 rounded-xl border ${
                  theme === 'dark'
                    ? 'border-amber-500/40 bg-amber-500/10'
                    : 'border-amber-400 bg-amber-50'
                }`}
              >
                <div
                  className={`flex items-start gap-2 font-black mb-1 ${
                    theme === 'dark' ? 'text-amber-300' : 'text-amber-900'
                  }`}
                >
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
                  <span>{lang === 'en' ? 'Consumed Ad Budget' : 'ব্যবহৃত বিজ্ঞাপনী ডলার'}</span>
                </div>
                <p
                  className={`font-medium ${
                    theme === 'dark' ? 'text-slate-200' : 'text-slate-800'
                  }`}
                >
                  {lang === 'en'
                    ? 'Once an advertising campaign starts running and budget is consumed by third-party advertising platforms (Meta, Google, TikTok, YouTube), spent advertising dollars are 100% strictly non-refundable under all circumstances.'
                    : 'বিজ্ঞাপনী ক্যাম্পেইন শুরু হওয়ার পর প্ল্যাটফর্মে খরচ হওয়া ডলার সম্পূর্ণ অফেরতযোগ্য। তৃতীয় পক্ষের প্ল্যাটফর্ম একবার ব্যবহৃত ডলার ফেরত দেয় না।'}
                </p>
              </div>

              <div
                className={`p-4 rounded-xl border ${
                  theme === 'dark'
                    ? 'border-emerald-500/40 bg-emerald-950/30'
                    : 'border-emerald-300 bg-emerald-50'
                }`}
              >
                <h4
                  className={`font-black mb-1 ${
                    theme === 'dark' ? 'text-emerald-300' : 'text-emerald-950'
                  }`}
                >
                  {lang === 'en' ? 'Unused Dollar Balance Refund Conditions' : 'অব্যবহৃত ব্যালেন্স রিফান্ডের শর্তাবলী'}
                </h4>
                <div
                  className={`space-y-2 font-medium ${
                    theme === 'dark' ? 'text-slate-200' : 'text-slate-800'
                  }`}
                >
                  <p>
                    {lang === 'en'
                      ? '• Unused balance of $100 USD or more: Eligible for refund back to client account. A processing and administrative fee of 1,500 BDT will be deducted from the total refund amount.'
                      : '• ১০০ ডলার ($100) বা তার বেশি অব্যবহৃত ব্যালেন্স: রিফান্ডের জন্য যোগ্য। প্রক্রিয়াকরণ ও প্রশাসনিক খরচ বাবদ ১,৫০০ টাকা কর্তন সাপেক্ষে অবশিষ্ট টাকা প্রদান করা হবে।'}
                  </p>
                  <p>
                    {lang === 'en'
                      ? '• Unused balance of under $100 USD: Not eligible for cash refunds. The remaining balance will remain credited to the client account and can be applied to any future boosting campaigns or services.'
                      : '• ১০০ ডলার ($100)-এর কম অব্যবহৃত ব্যালেন্স: ক্যাশ রিফান্ড প্রযোজ্য নয়। এই অবশিষ্ট অর্থ ক্লায়েন্টের অ্যাকাউন্টে ক্রেডিট হিসেবে জমা থাকবে এবং ভবিষ্যতে যেকোনো বুস্টিং বা সার্ভিসে ব্যবহার করা যাবে।'}
                  </p>
                </div>
              </div>

              <div
                className={`p-4 rounded-xl border ${
                  theme === 'dark'
                    ? 'border-slate-700/80 bg-slate-900/60'
                    : 'border-slate-300 bg-slate-50'
                }`}
              >
                <h4
                  className={`font-black mb-1 ${
                    theme === 'dark' ? 'text-white' : 'text-slate-950'
                  }`}
                >
                  {lang === 'en' ? 'Technical Setup & Service Fees' : 'টেকনিক্যাল সেটআপ ও সার্ভিস ফি'}
                </h4>
                <p
                  className={`font-medium ${
                    theme === 'dark' ? 'text-slate-200' : 'text-slate-700'
                  }`}
                >
                  {lang === 'en'
                    ? 'Service fees for completed technical configurations (such as Server-Side CAPI, GTM setup, Pixel troubleshooting, custom creative designs) are non-refundable once the technical deliverables have been deployed and verified.'
                    : 'সম্পন্ন হওয়া টেকনিক্যাল সেটআপ (যেমন সার্ভার CAPI, GTM, পিক্সেল ফিক্সিং ও ডিজাইন) ডেলিভারি ও যাচাইকরণের পর এর সার্ভিস ফি অফেরতযোগ্য।'}
                </p>
              </div>
            </div>
          )}

          {/* FINANCE TERMS CONTENT */}
          {type === 'finance' && (
            <div className="space-y-4">
              <div
                className={`p-4 rounded-xl border ${
                  theme === 'dark'
                    ? 'border-cyan-500/40 bg-cyan-950/40'
                    : 'border-cyan-200 bg-cyan-50'
                }`}
              >
                <h4
                  className={`font-black mb-1 ${
                    theme === 'dark' ? 'text-cyan-300' : 'text-cyan-950'
                  }`}
                >
                  {lang === 'en' ? '1. Advance Payment Requirement' : '১. অগ্রিম পেমেন্ট নিয়মাবলী'}
                </h4>
                <p
                  className={`font-medium ${
                    theme === 'dark' ? 'text-slate-200' : 'text-slate-800'
                  }`}
                >
                  {lang === 'en'
                    ? 'To initiate ad campaigns, technical setup, or design work, 100% of the agreed service fee and ad budget allotment must be confirmed in advance unless otherwise agreed in an enterprise corporate tier.'
                    : 'ক্যাম্পেইন লাইভ করা বা টেকনিক্যাল কাজ শুরুর পূর্বে সম্মত সার্ভিস ফি ও বিজ্ঞাপনী বাজেট ১০০% অগ্রিম পরিশোধ করতে হবে।'}
                </p>
              </div>

              <div
                className={`p-4 rounded-xl border ${
                  theme === 'dark'
                    ? 'border-slate-700/80 bg-slate-900/60'
                    : 'border-slate-300 bg-slate-50'
                }`}
              >
                <h4
                  className={`font-black mb-1 ${
                    theme === 'dark' ? 'text-white' : 'text-slate-950'
                  }`}
                >
                  {lang === 'en' ? '2. Currency & Exchange Rates' : '২. কারেন্সি ও ডলার রেট'}
                </h4>
                <p
                  className={`font-medium ${
                    theme === 'dark' ? 'text-slate-200' : 'text-slate-700'
                  }`}
                >
                  {lang === 'en'
                    ? 'For clients in Bangladesh paying in BDT, currency conversion follows the prevailing commercial agency dollar processing rate including international card transaction charges and relevant taxes. Conversion rates are quoted transparently during billing.'
                    : 'বাংলাদেশি ক্লায়েন্টদের জন্য BDT পেমেন্টে আন্তর্জাতিক ডুয়াল কারেন্সি কার্ড চার্জ, ব্যাংকিং ফি ও সংশ্লিষ্ট খরচ সমন্বয় করে প্রদেয় ডলার রেট নির্ধারণ করা হয়।'}
                </p>
              </div>

              <div
                className={`p-4 rounded-xl border ${
                  theme === 'dark'
                    ? 'border-slate-700/80 bg-slate-900/60'
                    : 'border-slate-300 bg-slate-50'
                }`}
              >
                <h4
                  className={`font-black mb-1 ${
                    theme === 'dark' ? 'text-white' : 'text-slate-950'
                  }`}
                >
                  {lang === 'en' ? '3. Accepted Payment Channels' : '৩. পেমেন্ট চ্যানেলসমূহ'}
                </h4>
                <p
                  className={`font-medium ${
                    theme === 'dark' ? 'text-slate-200' : 'text-slate-700'
                  }`}
                >
                  {lang === 'en'
                    ? 'We accept standard verified local mobile financial services (bKash, Nagad, Rocket) and direct bank transfers within Bangladesh, as well as international wire or card transfers for overseas clients.'
                    : 'আমরা বাংলাদেশের প্রচলিত এমএফএস (বিকাশ, নগদ, রকেট) এবং ব্যাংক ট্রান্সফারের মাধ্যমে পেমেন্ট গ্রহণ করি।'}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          className={`p-4 sm:p-6 border-t flex flex-col-reverse sm:flex-row items-center justify-between gap-3 ${
            theme === 'dark'
              ? 'border-slate-800 bg-slate-950/70'
              : 'border-slate-200 bg-slate-50'
          }`}
        >
          <a
            href={getGeneralWhatsAppUrl(lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 hover:underline font-bold cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{lang === 'en' ? 'Have questions regarding our terms? Chat on WhatsApp' : 'শর্তাবলী নিয়ে প্রশ্ন থাকলে হোয়াটসঅ্যাপে যোগাযোগ করুন'}</span>
          </a>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={handleClose}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl text-xs font-black text-slate-950 bg-cyan-400 hover:bg-cyan-300 shadow-md transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'I Understand / Close' : 'বুঝেছি / বন্ধ করুন'}</span>
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
};
