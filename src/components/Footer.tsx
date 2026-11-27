import React from 'react';
import { Language, Theme } from '../types';
import { categories } from '../data/categories';
import { translations } from '../data/translations';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';
import {
  MAIN_WEBSITE_URL,
  WHATSAPP_DISPLAY_PHONE,
  WHATSAPP_INT_PHONE,
  getGeneralWhatsAppUrl,
} from '../utils/whatsapp';
import {
  Phone,
  Mail,
  MapPin,
  ExternalLink,
  Shield,
  FileText,
  DollarSign,
  Heart,
  Facebook,
  Globe,
} from 'lucide-react';

interface FooterProps {
  lang: Language;
  theme: Theme;
  onSelectCategory: (categoryId: string) => void;
  onOpenLegal: (type: 'terms' | 'refund' | 'finance') => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  theme,
  onSelectCategory,
  onOpenLegal,
}) => {
  const t = translations[lang];

  return (
    <footer
      id="main-footer"
      className="border-t bg-[#050811] border-slate-800 text-slate-300 transition-colors"
    >
      {/* Top Banner Disclaimer */}
      <div className="border-b border-slate-800/80 bg-slate-950/60 py-3.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto text-center text-xs text-slate-300 leading-relaxed max-w-5xl font-medium">
          <span className="font-bold text-cyan-400">Disclaimer: </span>
          {t.legalDisclaimer}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Column 1: Brand Info (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#" className="inline-block">
              <BrandLogo size="md" theme="dark" />
            </a>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-300 font-medium">
              {t.footer.aboutAgency}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={getGeneralWhatsAppUrl(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl text-xs font-black text-white bg-[#25D366] hover:bg-[#20bd5a] shadow-md shadow-[#25D366]/30 inline-flex items-center gap-2 cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{t.nav.chatWhatsApp}</span>
              </a>

              <a
                href={MAIN_WEBSITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-xl text-xs font-bold border border-slate-700 bg-slate-800/80 text-slate-200 hover:text-white hover:border-slate-500 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-cyan-400" />
                <span>{t.footer.mainWebsiteLink}</span>
                <ExternalLink className="w-3 h-3 opacity-80" />
              </a>
            </div>
          </div>

          {/* Column 2: Categories (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">
              {t.footer.servicesCol}
            </h4>
            <ul className="space-y-2 text-xs font-medium">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <a
                    href="#services"
                    onClick={() => onSelectCategory(cat.id)}
                    className="text-slate-300 hover:text-cyan-300 transition-colors flex items-center justify-between group py-0.5 cursor-pointer"
                  >
                    <span>{lang === 'en' ? cat.name : cat.nameBn}</span>
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300 group-hover:text-cyan-300 group-hover:border-cyan-500/40">
                      {cat.serviceCount}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick & Legal Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">
              {t.footer.quickLinksCol}
            </h4>
            <ul className="space-y-2.5 text-xs font-medium">
              <li>
                <a href="#services" className="text-slate-300 hover:text-cyan-300 transition-colors cursor-pointer">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="#categories" className="text-slate-300 hover:text-cyan-300 transition-colors cursor-pointer">
                  {t.nav.categories}
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="text-slate-300 hover:text-cyan-300 transition-colors cursor-pointer">
                  {t.nav.howItWorks}
                </a>
              </li>
              <li>
                <a href="#why-us" className="text-slate-300 hover:text-cyan-300 transition-colors cursor-pointer">
                  {t.nav.whyUs}
                </a>
              </li>
              <li>
                <a href="#faq" className="text-slate-300 hover:text-cyan-300 transition-colors cursor-pointer">
                  {t.nav.faqs}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('terms')}
                  className="text-slate-300 hover:text-cyan-300 transition-colors text-left cursor-pointer"
                >
                  {t.nav.terms}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('refund')}
                  className="text-slate-300 hover:text-cyan-300 transition-colors text-left cursor-pointer"
                >
                  {t.nav.refund}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('finance')}
                  className="text-slate-300 hover:text-cyan-300 transition-colors text-left cursor-pointer"
                >
                  {t.nav.financeTerms}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Direct Contact (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">
              {t.footer.contactCol}
            </h4>
            <div className="space-y-2.5 text-xs">
              <a
                href={getGeneralWhatsAppUrl(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-900/80 border border-slate-700/80 hover:border-emerald-500/60 hover:text-emerald-300 transition-colors cursor-pointer text-slate-200"
              >
                <div className="w-6 h-6 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="font-bold text-white">{WHATSAPP_DISPLAY_PHONE}</div>
                  <div className="text-[10px] text-slate-400">Official WhatsApp & Direct Line</div>
                </div>
              </a>

              <a
                href={`mailto:${t.footer.email}`}
                className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-900/80 border border-slate-700/80 hover:border-cyan-500/60 hover:text-cyan-300 transition-colors cursor-pointer text-slate-200"
              >
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <div>
                  <div className="font-bold text-white">{t.footer.email}</div>
                  <div className="text-[10px] text-slate-400">Business Inquiries & Support</div>
                </div>
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-900/80 border border-slate-700/80 hover:border-blue-500/60 hover:text-blue-300 transition-colors cursor-pointer text-slate-200"
              >
                <Facebook className="w-4 h-4 text-blue-400 shrink-0" />
                <div>
                  <div className="font-bold text-white">{t.footer.facebookPage}</div>
                  <div className="text-[10px] text-slate-400">Daily Updates & Case Studies</div>
                </div>
              </a>

              <div className="flex items-start gap-2.5 p-2 text-slate-300 font-medium">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>
                  {lang === 'bn'
                    ? 'মিরপুর-২, ঢাকা, বাংলাদেশ — সারা দেশে ও গ্লোবাল ক্লায়েন্টদের সেবা দিচ্ছি'
                    : 'Mirpur-2, Dhaka, Bangladesh — Serving nationwide & global clients'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} {t.footer.rights}
          </div>
          <div className="flex items-center gap-4 font-medium">
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              {t.nav.terms}
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => onOpenLegal('refund')}
              className="text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              {t.nav.refund}
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => onOpenLegal('finance')}
              className="text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              {t.nav.financeTerms}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
