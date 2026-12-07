import { useContext } from 'react';
import { LanguageContext } from '@/lib/language';

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage requires LanguageProvider');
  return context;
}
