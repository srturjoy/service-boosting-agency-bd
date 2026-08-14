import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { InquiryFormData, Language, Theme, Service } from '../types';
import { categories } from '../data/categories';
import { allServices } from '../data/services';
import { translations } from '../data/translations';
import { getWhatsAppUrlForLead } from '../utils/whatsapp';
import {
  Send,
  MessageCircle,
  CheckCircle2,
  Sparkles,
  Phone,
  Mail,
  User,
  Building,
  Layers,
  DollarSign,
  Globe,
  FileText,
} from 'lucide-react';

interface LeadFormProps {
  lang: Language;
  theme: Theme;
  prefillService?: Service | null;
  onClearPrefill?: () => void;
}

export const LeadForm: React.FC<LeadFormProps> = ({
  lang,
  theme,
  prefillService,
  onClearPrefill,
}) => {
  const t = translations[lang];

  const [formData, setFormData] = useState<InquiryFormData>({
    fullName: '',
    phone: '',
    email: '',
    businessName: '',
    categoryId: 'fb-boosting',
    serviceSlug: '',
    budgetRange: '$50 - $100',
    socialLink: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState('');

  useEffect(() => {
    if (prefillService) {
      setFormData((prev) => ({
        ...prev,
        categoryId: prefillService.categoryId,
        serviceSlug: prefillService.slug,
        message: `I am interested in ${prefillService.name} (Starting from $${
          prefillService.startingPrice ?? 'Contact'
        }). Please provide quotation and details.`,
      }));
    }
  }, [prefillService]);

  const availableServicesForCategory = allServices.filter(
    (s) => s.categoryId === formData.categoryId
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const serviceObj = allServices.find((s) => s.slug === formData.serviceSlug);
    const waUrl = getWhatsAppUrlForLead(formData, serviceObj?.name);
    setLastWhatsAppUrl(waUrl);
    setSubmitted(true);

    // Automatically open WhatsApp in new tab
    window.open(waUrl, '_blank');
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      fullName: '',
      phone: '',
      email: '',
      businessName: '',
      categoryId: 'fb-boosting',
      serviceSlug: '',
      budgetRange: '$50 - $100',
      socialLink: '',
      message: '',
    });
    if (onClearPrefill) onClearPrefill();
  };

  return (
    <section id="contact" className="py-16 scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
          className={`relative rounded-3xl p-6 sm:p-10 border shadow-2xl overflow-hidden ${
            theme === 'dark'
              ? 'bg-gradient-to-b from-[#0b1120] to-[#070b14] border-slate-700/80'
              : 'bg-white border-slate-200 shadow-slate-200'
          }`}
        >
          {/* Subtle top light bar */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400" />

          {/* Form Header */}
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div
              className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold border mb-3 ${
                theme === 'dark'
                  ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40'
                  : 'bg-cyan-100 text-cyan-900 border-cyan-300'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.leadForm.badge}</span>
            </div>
            <h2
              className={`text-2xl sm:text-3xl font-black tracking-tight mb-2 ${
                theme === 'dark' ? 'text-white' : 'text-slate-950'
              }`}
            >
              {t.leadForm.title}
            </h2>
            <p
              className={`text-xs sm:text-sm font-medium ${
                theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {t.leadForm.subtitle}
            </p>
          </div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8 space-y-4"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto shadow-md border border-emerald-500/40">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3
                className={`text-xl font-black ${
                  theme === 'dark' ? 'text-white' : 'text-slate-950'
                }`}
              >
                {t.leadForm.successTitle}
              </h3>
              <p
                className={`text-sm max-w-md mx-auto leading-relaxed font-medium ${
                  theme === 'dark' ? 'text-slate-200' : 'text-slate-700'
                }`}
              >
                {t.leadForm.successDesc}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
                <motion.a
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  href={lastWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-2xl text-xs sm:text-sm font-black text-slate-950 bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 hover:brightness-110 shadow-lg shadow-cyan-500/25 inline-flex items-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-slate-950 stroke-none" />
                  <span>{t.leadForm.openWhatsAppNow}</span>
                </motion.a>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={handleReset}
                  className={`px-5 py-3.5 rounded-2xl text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
                    theme === 'dark'
                      ? 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white'
                      : 'border-slate-300 bg-slate-100 text-slate-800 hover:bg-slate-200'
                  }`}
                >
                  {t.leadForm.submitAnother}
                </motion.button>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              {/* Row 1: Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    className={`text-xs font-black uppercase tracking-wider block mb-1.5 ${
                      theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
                    }`}
                  >
                    {t.leadForm.fullName} <span className="text-cyan-400">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <User
                      className={`w-4 h-4 absolute left-3 pointer-events-none ${
                        theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    />
                    <input
                      required
                      type="text"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      placeholder="e.g. Tanvir Ahmed"
                      className={`w-full pl-9 pr-3 py-2.5 text-xs sm:text-sm rounded-xl border outline-none font-medium transition-all ${
                        theme === 'dark'
                          ? 'bg-slate-900 border-slate-700 text-white placeholder:text-slate-400 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400'
                          : 'bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label
                    className={`text-xs font-black uppercase tracking-wider block mb-1.5 ${
                      theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
                    }`}
                  >
                    {t.leadForm.phone} <span className="text-cyan-400">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <Phone
                      className={`w-4 h-4 absolute left-3 pointer-events-none ${
                        theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    />
                    <input
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="017XXXXXXXX / +88015..."
                      className={`w-full pl-9 pr-3 py-2.5 text-xs sm:text-sm rounded-xl border outline-none font-medium transition-all ${
                        theme === 'dark'
                          ? 'bg-slate-900 border-slate-700 text-white placeholder:text-slate-400 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400'
                          : 'bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500'
                      }`}
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: Email & Business Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    className={`text-xs font-black uppercase tracking-wider block mb-1.5 ${
                      theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
                    }`}
                  >
                    {t.leadForm.businessName} <span className="text-cyan-400">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <Building
                      className={`w-4 h-4 absolute left-3 pointer-events-none ${
                        theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    />
                    <input
                      required
                      type="text"
                      value={formData.businessName}
                      onChange={(e) =>
                        setFormData({ ...formData, businessName: e.target.value })
                      }
                      placeholder="e.g. Trendy Fashion BD"
                      className={`w-full pl-9 pr-3 py-2.5 text-xs sm:text-sm rounded-xl border outline-none font-medium transition-all ${
                        theme === 'dark'
                          ? 'bg-slate-900 border-slate-700 text-white placeholder:text-slate-400 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400'
                          : 'bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label
                    className={`text-xs font-black uppercase tracking-wider block mb-1.5 ${
                      theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
                    }`}
                  >
                    {t.leadForm.email} (Optional)
                  </label>
                  <div className="relative flex items-center">
                    <Mail
                      className={`w-4 h-4 absolute left-3 pointer-events-none ${
                        theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="example@gmail.com"
                      className={`w-full pl-9 pr-3 py-2.5 text-xs sm:text-sm rounded-xl border outline-none font-medium transition-all ${
                        theme === 'dark'
                          ? 'bg-slate-900 border-slate-700 text-white placeholder:text-slate-400 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400'
                          : 'bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500'
                      }`}
                    />
                  </div>
                </div>
              </div>

              {/* Row 3: Category & Specific Service */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    className={`text-xs font-black uppercase tracking-wider block mb-1.5 ${
                      theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
                    }`}
                  >
                    {t.leadForm.category}
                  </label>
                  <select
                    value={formData.categoryId}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        categoryId: e.target.value,
                        serviceSlug: '',
                      })
                    }
                    className={`w-full px-3 py-2.5 text-xs sm:text-sm rounded-xl border outline-none font-medium cursor-pointer transition-all ${
                      theme === 'dark'
                        ? 'bg-slate-900 border-slate-700 text-white focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400'
                        : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500'
                    }`}
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id} className="bg-slate-900 text-white py-1">
                        {lang === 'en' ? cat.name : cat.nameBn}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    className={`text-xs font-black uppercase tracking-wider block mb-1.5 ${
                      theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
                    }`}
                  >
                    {t.leadForm.specificService}
                  </label>
                  <select
                    value={formData.serviceSlug}
                    onChange={(e) =>
                      setFormData({ ...formData, serviceSlug: e.target.value })
                    }
                    className={`w-full px-3 py-2.5 text-xs sm:text-sm rounded-xl border outline-none font-medium cursor-pointer transition-all ${
                      theme === 'dark'
                        ? 'bg-slate-900 border-slate-700 text-white focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400'
                        : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500'
                    }`}
                  >
                    <option value="" className="bg-slate-900 text-white">
                      {t.leadForm.selectService}
                    </option>
                    {availableServicesForCategory.map((s) => (
                      <option key={s.id} value={s.slug} className="bg-slate-900 text-white py-1">
                        {s.name} ({s.startingPrice !== null ? `$${s.startingPrice}` : 'Contact'})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Row 4: Budget Range & Social Link */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    className={`text-xs font-black uppercase tracking-wider block mb-1.5 ${
                      theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
                    }`}
                  >
                    {t.leadForm.budgetRange}
                  </label>
                  <select
                    value={formData.budgetRange}
                    onChange={(e) =>
                      setFormData({ ...formData, budgetRange: e.target.value })
                    }
                    className={`w-full px-3 py-2.5 text-xs sm:text-sm rounded-xl border outline-none font-medium cursor-pointer transition-all ${
                      theme === 'dark'
                        ? 'bg-slate-900 border-slate-700 text-white focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400'
                        : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500'
                    }`}
                  >
                    <option value="Under $50" className="bg-slate-900 text-white">{t.leadForm.budgetUnder50}</option>
                    <option value="$50 - $100" className="bg-slate-900 text-white">{t.leadForm.budget50to100}</option>
                    <option value="$100 - $250" className="bg-slate-900 text-white">{t.leadForm.budget100to250}</option>
                    <option value="$250 - $500" className="bg-slate-900 text-white">{t.leadForm.budget250to500}</option>
                    <option value="$500+" className="bg-slate-900 text-white">{t.leadForm.budget500Plus}</option>
                    <option value="Custom / Undecided" className="bg-slate-900 text-white">{t.leadForm.budgetCustom}</option>
                  </select>
                </div>

                <div>
                  <label
                    className={`text-xs font-black uppercase tracking-wider block mb-1.5 ${
                      theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
                    }`}
                  >
                    {t.leadForm.socialLink}
                  </label>
                  <div className="relative flex items-center">
                    <Globe
                      className={`w-4 h-4 absolute left-3 pointer-events-none ${
                        theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    />
                    <input
                      type="url"
                      value={formData.socialLink}
                      onChange={(e) =>
                        setFormData({ ...formData, socialLink: e.target.value })
                      }
                      placeholder="https://facebook.com/yourpage"
                      className={`w-full pl-9 pr-3 py-2.5 text-xs sm:text-sm rounded-xl border outline-none font-medium transition-all ${
                        theme === 'dark'
                          ? 'bg-slate-900 border-slate-700 text-white placeholder:text-slate-400 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400'
                          : 'bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500'
                      }`}
                    />
                  </div>
                </div>
              </div>

              {/* Message */}
              <div>
                <label
                  className={`text-xs font-black uppercase tracking-wider block mb-1.5 ${
                    theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
                  }`}
                >
                  {t.leadForm.message} <span className="text-cyan-400">*</span>
                </label>
                <textarea
                  required
                  rows={3}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder={t.leadForm.messagePlaceholder}
                  className={`w-full p-3 text-xs sm:text-sm rounded-xl border outline-none font-medium transition-all ${
                    theme === 'dark'
                      ? 'bg-slate-900 border-slate-700 text-white placeholder:text-slate-400 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400'
                      : 'bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500'
                  }`}
                />
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-3.5 sm:py-4 rounded-2xl text-xs sm:text-sm font-black text-slate-950 bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 hover:brightness-110 shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{t.leadForm.submitBtn}</span>
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};
