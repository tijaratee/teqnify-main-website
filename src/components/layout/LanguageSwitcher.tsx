import { Languages } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';

export default function LanguageSwitcher() {
  const { language, isArabic, setLanguage, t } = useLanguage();
  return <button type="button" className="language-switch" onClick={() => setLanguage(isArabic ? 'en' : 'ar')}
    aria-label={t(isArabic ? 'Switch to English' : 'Switch to Arabic')} title={t('Choose your language')}>
    <Languages size={18} aria-hidden="true" />
    <span lang={isArabic ? 'en' : 'ar'} className={language === 'en' ? 'arabic-label' : ''}>{isArabic ? 'EN' : 'العربية'}</span>
  </button>;
}
