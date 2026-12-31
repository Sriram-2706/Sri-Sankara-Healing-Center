import en from '../content/en';
import ta from '../content/ta';

export const locales = ['en', 'ta'] as const;
export type Locale = typeof locales[number];
export const copy = { en, ta };
export const navigation = ['home', 'about', 'treatments', 'gallery', 'faqs', 'contact'] as const;
export const legal = ['privacy', 'disclaimer'] as const;
export const pagePath = {
  home: '', about: 'about', treatments: 'treatments', gallery: 'gallery', faqs: 'faqs',
  contact: 'contact', privacy: 'privacy-policy', disclaimer: 'healthcare-disclaimer',
};
export type Page = keyof typeof pagePath;
export const treatmentIds = ['acupuncture', 'acupressure', 'gua-sha', 'cupping', 'cosmetic-acupuncture', 'aromatherapy', 'hijama'] as const;
export type TreatmentId = typeof treatmentIds[number];
export const treatmentPath = (id: TreatmentId) => `treatments/${id}`;
export const routes = [...Object.values(pagePath), ...treatmentIds.map(treatmentPath)];
