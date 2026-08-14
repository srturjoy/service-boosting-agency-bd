import { Service, InquiryFormData } from '../types';

export const AGENCY_PHONE = '01518961899';
export const WHATSAPP_DISPLAY_PHONE = '01518961899';
export const WHATSAPP_INT_PHONE = '8801518961899';
export const MAIN_WEBSITE_URL = 'https://boostingagencyofficial.site/';
export const FACEBOOK_PAGE_URL = 'https://www.facebook.com/boostingagencyofficial';
export const AGENCY_EMAIL = 'turjoy144@gmail.com';

export function getWhatsAppUrlForService(service: Service, lang: 'en' | 'bn' = 'en'): string {
  let message = '';
  if (lang === 'bn') {
    if (service.startingPrice !== null) {
      message = `হ্যালো Boosting Agency BD, আমি "${service.name} (${service.nameBn})" সার্ভিসে আগ্রহী। আপনাদের ওয়েবসাইটে Starting From $${service.startingPrice} দেখেছি। এ সম্পর্কে বিস্তারিত ও ফাইনাল কোটেশন জানতে চাই।`;
    } else {
      message = `হ্যালো Boosting Agency BD, আমি "${service.name} (${service.nameBn})" সার্ভিসে আগ্রহী। দয়া করে এই সার্ভিসের বিস্তারিত ও কোটেশন জানাবেন।`;
    }
  } else {
    if (service.startingPrice !== null) {
      message = `Hello Boosting Agency BD, I am interested in ${service.name}. I saw the starting price of $${service.startingPrice} on your website. I would like to know the details and final quotation.`;
    } else {
      message = `Hello Boosting Agency BD, I am interested in ${service.name}. Please provide me with the details and quotation.`;
    }
  }
  return `https://wa.me/${WHATSAPP_INT_PHONE}?text=${encodeURIComponent(message)}`;
}

export function getWhatsAppUrlForLead(data: InquiryFormData, serviceName?: string): string {
  const parts = [
    `*New Project Inquiry - Boosting Agency BD*`,
    `----------------------------------------`,
    `*Name:* ${data.fullName}`,
    `*Phone/WhatsApp:* ${data.phone}`,
    data.email ? `*Email:* ${data.email}` : null,
    `*Business/Page:* ${data.businessName}`,
    `*Category:* ${data.categoryId}`,
    serviceName ? `*Service:* ${serviceName}` : null,
    `*Budget Range:* ${data.budgetRange}`,
    data.socialLink ? `*Link:* ${data.socialLink}` : null,
    `*Message / Requirement:* ${data.message}`,
  ].filter(Boolean);

  const text = parts.join('\n');
  return `https://wa.me/${WHATSAPP_INT_PHONE}?text=${encodeURIComponent(text)}`;
}

export function getGeneralWhatsAppUrl(lang: 'en' | 'bn' = 'en'): string {
  const message =
    lang === 'bn'
      ? 'হ্যালো Boosting Agency BD, আমি ডিজিটাল মার্কেটিং সার্ভিস সম্পর্কে কথা বলতে চাই।'
      : 'Hello Boosting Agency BD, I would like to consult about your digital marketing services.';
  return `https://wa.me/${WHATSAPP_INT_PHONE}?text=${encodeURIComponent(message)}`;
}
