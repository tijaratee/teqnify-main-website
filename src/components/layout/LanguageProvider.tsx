import { useCallback, useLayoutEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { ARABIC_TRANSLATIONS, LanguageContext } from '@/lib/language';
import type { Language } from '@/lib/language';
interface Props { children: ReactNode }

export default function LanguageProvider({ children }: Props) {
  const [language, setLanguage] = useState<Language>(() => {
    try { return localStorage.getItem('teqnify-language') === 'ar' ? 'ar' : 'en'; }
    catch { return 'en'; } // Storage may be blocked in private browsers.
  });
  const isArabic = language === 'ar';
  const t = useCallback((text: string) => isArabic ? ARABIC_TRANSLATIONS[text] ?? text : text, [isArabic]);
  const number = useCallback((value: number, options?: Intl.NumberFormatOptions) => new Intl.NumberFormat(isArabic ? 'ar-BH' : 'en', options).format(value), [isArabic]);
  useLayoutEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    document.title = isArabic ? 'تكنيفاي | حلول تقنية وكفاءات وتعلّم' : 'Teqnify | Technology, Talent & Transformation';
    document.querySelector('meta[name="description"]')?.setAttribute('content', isArabic
      ? 'تكنيفاي للحلول التقنية: برمجيات مخصصة ومنتجات سحابية وتوظيف وذكاء اصطناعي وأكاديمية. مقرنا البحرين ونخدمك حول العالم.'
      : 'Teqnify Technology Solutions: custom software, SaaS products, recruitment, AI and cloud services, and professional training. Based in Bahrain, serving worldwide.');
    try { localStorage.setItem('teqnify-language', language); }
    catch { console.info('Language preference storage unavailable'); }
    console.log('Website language changed:', language);
  }, [language, isArabic]);
  const value = useMemo(() => ({ language, isArabic, setLanguage, t, number }), [language, isArabic, t, number]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
