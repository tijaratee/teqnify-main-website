import { createContext } from 'react';
import { COMMON_AR } from '@/constants/translations/common';
import { HOME_AR } from '@/constants/translations/home';
import { BUSINESS_AR } from '@/constants/translations/business';
import { CONTACT_AR } from '@/constants/translations/contact';

export type Language = 'en' | 'ar';
export type Translate = (text: string) => string;
export interface LanguageState {
  language: Language;
  isArabic: boolean;
  setLanguage: (language: Language) => void;
  t: Translate;
  number: (value: number, options?: Intl.NumberFormatOptions) => string;
}
export const ARABIC_TRANSLATIONS = { ...COMMON_AR, ...HOME_AR, ...BUSINESS_AR, ...CONTACT_AR };
export const LanguageContext = createContext<LanguageState | null>(null);
