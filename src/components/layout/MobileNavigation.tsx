import { Link } from 'react-router-dom';
import { ArrowUpRight, Briefcase } from 'lucide-react';
import { SERVICES, PORTAL_URL, CAREERS_URL } from '@/constants/business';
import { useLanguage } from '@/hooks/useLanguage';
interface Props { onClose: () => void }

export default function MobileNavigation({ onClose }: Props) {
  const { t } = useLanguage();
  return <nav id="mobile-navigation" aria-label={t('Mobile navigation')} className="mobile-navigation shell lg:hidden">
    <Link className="nav-link" to="/" onClick={onClose}>{t('Home')}</Link>
    <p className="eyebrow px-3 pb-1 pt-4">{t('Solutions')}</p>
    {SERVICES.map(service => <Link className="nav-link flex items-center gap-3" key={service.slug} to={`/solutions/${service.slug}`} onClick={onClose}>
      <service.icon size={18} className="shrink-0 text-accent" aria-hidden="true" />{t(service.title)}
    </Link>)}
    <div className="mt-2 grid grid-cols-2 border-t border-border pt-2">
      <Link className="nav-link" to="/#products" onClick={onClose}>{t('SaaS Products')}</Link>
      <Link className="nav-link" to="/#about" onClick={onClose}>{t('About us')}</Link>
      <Link className="nav-link" to="/contact" onClick={onClose}>{t('Contact us')}</Link>
    </div>
    <a className="portal-button mt-3" href={PORTAL_URL} target="_blank" rel="noopener noreferrer" onClick={onClose}>
      {t('Access Portal')}<ArrowUpRight size={16} className="directional-icon" />
    </a>
    <a className="portal-button mt-2" href={CAREERS_URL} target="_blank" rel="noopener noreferrer" onClick={onClose}>
      <Briefcase size={16} aria-hidden="true" />{t('Careers')}<ArrowUpRight size={16} className="directional-icon" />
    </a>
  </nav>;
}
