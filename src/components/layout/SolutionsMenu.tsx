import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '@/constants/business';
import { useLanguage } from '@/hooks/useLanguage';
interface Props { onClose: () => void }

export default function SolutionsMenu({ onClose }: Props) {
  const { t } = useLanguage();
  return <div id="solutions-menu" className="solutions-menu">
    <p className="eyebrow border-b border-border px-4 py-4">{t('Explore our ecosystem')}</p>
    <div className="p-2">{SERVICES.map(service => <Link key={service.slug} to={`/solutions/${service.slug}`} onClick={onClose}
      className="group flex min-h-16 items-center gap-4 rounded-xl p-3 hover:bg-secondary">
      <span className="icon-tile shrink-0"><service.icon size={21} aria-hidden="true" /></span>
      <span className="min-w-0 flex-1"><span className="block text-base font-semibold">{t(service.title)}</span>
        <span className="mt-1 block text-sm text-muted-foreground">{t(service.tags[0])} · {t(service.tags[1])}</span></span>
      <ArrowUpRight size={17} className="directional-icon shrink-0 text-accent" aria-hidden="true" />
    </Link>)}</div>
  </div>;
}
