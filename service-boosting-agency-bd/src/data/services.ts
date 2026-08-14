import { Service } from '../types';
import { facebookServices } from './services/facebook';
import { youtubeServices } from './services/youtube';
import { googleServices } from './services/google';
import { tiktokServices } from './services/tiktok';
import { setupAndTrackingServices } from './services/setupAndTracking';
import { creativeAndOtherServices } from './services/creativeAndOther';

export const allServices: Service[] = [
  ...facebookServices,
  ...youtubeServices,
  ...googleServices,
  ...tiktokServices,
  ...setupAndTrackingServices,
  ...creativeAndOtherServices,
];

export const getServiceBySlug = (slug: string): Service | undefined => {
  return allServices.find((s) => s.slug === slug);
};

export const getServicesByCategory = (categoryId: string): Service[] => {
  return allServices.filter((s) => s.categoryId === categoryId);
};

export const getPopularServices = (): Service[] => {
  return allServices.filter((s) => s.popular);
};

export const getRelatedServices = (service: Service): Service[] => {
  if (!service.relatedServiceSlugs || service.relatedServiceSlugs.length === 0) {
    return allServices
      .filter((s) => s.categoryId === service.categoryId && s.id !== service.id)
      .slice(0, 3);
  }
  return service.relatedServiceSlugs
    .map((slug) => allServices.find((s) => s.slug === slug))
    .filter((s): s is Service => Boolean(s))
    .slice(0, 4);
};
