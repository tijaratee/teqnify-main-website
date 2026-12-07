import { Link } from 'react-router-dom';
import { useLanguage } from '@/hooks/useLanguage';

export default function Brand() {
  const { t } = useLanguage();
  return <Link to="/" aria-label={t('Teqnify homepage')} className="inline-flex shrink-0 items-center gap-3">
    <span dir="ltr" className="font-display text-[26px] font-bold tracking-[-.06em] sm:text-3xl"><span className="text-accent">&lt;</span>teqnify<span className="text-accent">/&gt;</span></span>
    <span className="hidden max-w-20 border-s border-border ps-3 text-[10px] font-medium uppercase leading-5 tracking-[.12em] 2xl:block">{t('Technology Solutions')}</span>
  </Link>;
}
