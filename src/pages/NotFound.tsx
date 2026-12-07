import { Link } from 'react-router-dom';
import { useLanguage } from '@/hooks/useLanguage';

export default function NotFound() {
  const { t } = useLanguage();
  return <main className="shell flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
    <p className="eyebrow mb-4">{t('404 / Uncharted territory')}</p><h1 className="mb-4 text-4xl font-semibold">{t("This page isn't on the map.")}</h1>
    <p className="mb-8 text-base text-muted-foreground">{t("Let's get you back to the possibilities.")}</p><Link to="/" className="primary-button">{t('Back to Teqnify')}</Link>
  </main>;
}
