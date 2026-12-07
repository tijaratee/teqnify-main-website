import { useLanguage } from '@/hooks/useLanguage';

export default function ErrorFallback() {
  const { t } = useLanguage();
  return <div className="shell py-20" role="alert">
    <h1 className="mb-4 text-3xl font-semibold">{t("This view couldn't load.")}</h1>
    <p className="mb-6 text-muted-foreground">{t('Refresh the page, or contact our team directly.')}</p>
    <a href="mailto:contact@teqnify.tech" className="primary-button">{t('Contact Teqnify')}</a>
  </div>;
}
