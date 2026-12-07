import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, ChevronDown } from 'lucide-react';
import Brand from '@/components/layout/Brand';
import LanguageSwitcher from '@/components/layout/LanguageSwitcher';
import SolutionsMenu from '@/components/layout/SolutionsMenu';
import MobileNavigation from '@/components/layout/MobileNavigation';
import { PORTAL_URL } from '@/constants/business';
import { useLanguage } from '@/hooks/useLanguage';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [services, setServices] = useState(false);
  const location = useLocation();
  const { t, language } = useLanguage();
  const header = useRef<HTMLElement>(null);
  const solutionsButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => { setOpen(false); setServices(false); }, [location.key, language]);
  useEffect(() => {
    const closeOutside = (event: PointerEvent) => { if (event.target instanceof Node && !header.current?.contains(event.target)) { setOpen(false); setServices(false); } };
    const closeEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') { if (services) solutionsButton.current?.focus(); if (open) menuButton.current?.focus(); setOpen(false); setServices(false); } };
    document.addEventListener('pointerdown', closeOutside); document.addEventListener('keydown', closeEscape);
    return () => { document.removeEventListener('pointerdown', closeOutside); document.removeEventListener('keydown', closeEscape); };
  }, [services, open]);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow; document.body.style.overflow = 'hidden';
    const media = matchMedia('(min-width: 1024px)'); const close = () => { if (media.matches) setOpen(false); };
    media.addEventListener('change', close);
    return () => { document.body.style.overflow = previous; media.removeEventListener('change', close); };
  }, [open]);
  return <header ref={header} className="site-header sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-xl">
    <div className="shell flex h-20 items-center justify-between gap-2 sm:gap-4"><Brand />
      <nav aria-label={t('Main navigation')} className="hidden items-center gap-2 text-sm lg:flex xl:gap-4">
        <Link to="/" aria-current={location.pathname === '/' ? 'page' : undefined} className="desktop-nav-link">{t('Home')}</Link>
        <div className="relative"><button ref={solutionsButton} type="button" onClick={() => setServices(!services)} aria-expanded={services} aria-controls="solutions-menu" className="desktop-nav-link flex items-center gap-1">
          {t('Solutions')}<ChevronDown size={14} className={services ? 'rotate-180' : ''} /></button>
          {services && <SolutionsMenu onClose={() => setServices(false)} />}
        </div>
        <Link to="/#products" className="desktop-nav-link">{t('SaaS Products')}</Link>
        <Link to="/#about" className="desktop-nav-link">{t('About us')}</Link>
        <Link to="/contact" aria-current={location.pathname === '/contact' ? 'page' : undefined} className="desktop-nav-link">{t('Contact')}</Link>
      </nav>
      <div className="flex shrink-0 items-center gap-2 sm:gap-3"><LanguageSwitcher />
        <a href={PORTAL_URL} target="_blank" rel="noopener noreferrer" className="portal-button hidden !min-h-11 !px-4 md:inline-flex"><span className="h-1.5 w-1.5 rounded-full bg-success" />{t('Access Portal')}<ArrowUpRight size={15} className="directional-icon" /></a>
        <button ref={menuButton} type="button" aria-label={t(open ? 'Close menu' : 'Open menu')} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)} className="flex h-11 w-11 items-center justify-center rounded-lg border border-border hover:bg-secondary lg:hidden">{open ? <X size={21} /> : <Menu size={21} />}</button>
      </div>
    </div>{open && <MobileNavigation onClose={() => setOpen(false)} />}
  </header>;
}
