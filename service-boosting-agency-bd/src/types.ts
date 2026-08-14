export type Language = 'en' | 'bn';
export type Theme = 'dark' | 'light';

export interface Service {
  id: number;
  name: string;
  nameBn: string;
  slug: string;
  categoryId: string;
  platform: 'facebook' | 'instagram' | 'meta' | 'youtube' | 'google' | 'tiktok' | 'analytics' | 'creative' | 'general';
  startingPrice: number | null; // null represents "Contact for Pricing"
  currency: 'USD';
  shortDesc: string;
  shortDescBn: string;
  fullDesc: string;
  fullDescBn: string;
  deliverables: string[];
  deliverablesBn: string[];
  targetAudience: string[];
  targetAudienceBn: string[];
  processSteps: string[];
  processStepsBn: string[];
  keywords: string[];
  popular?: boolean;
  relatedServiceSlugs?: string[];
  badge?: string;
  badgeBn?: string;
}

export interface ServiceCategory {
  id: string;
  name: string;
  nameBn: string;
  slug: string;
  icon: string;
  shortDescription: string;
  shortDescriptionBn: string;
  accentColor: string;
  serviceCount: number;
}

export interface FAQItem {
  id: string;
  question: string;
  questionBn: string;
  answer: string;
  answerBn: string;
  category: 'general' | 'advertising' | 'pricing' | 'tracking' | 'refund';
}

export interface InquiryFormData {
  fullName: string;
  phone: string;
  email: string;
  businessName: string;
  categoryId: string;
  serviceSlug: string;
  budgetRange: string;
  message: string;
  socialLink?: string;
}
