import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SERVICES } from '@/constants/business';
import Reveal from '@/components/features/Reveal';
import { BlurWords, useTilt } from '@/components/features/Motion';
import { useLanguage } from '@/hooks/useLanguage';

export default function ServicesSection() {
  const { t, number } = useLanguage();
  const tilt = useTilt();
  return <section id="solutions" className="section border-t border-border"><div className="shell">
    <Reveal className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end"><div>
      <p className="eyebrow mb-4">{t('The Teqnify ecosystem')}</p>
      <h2 className="section-title">
        <span className="block"><BlurWords text={t('Five capabilities.')} whenVisible /></span>
        <span className="block text-muted-foreground"><BlurWords text={t('One powerful partner.')} baseDelay={120} whenVisible /></span>
      </h2>
    </div><p className="max-w-sm text-base leading-7 text-muted-foreground">{t('Everything you need to build, scale, hire, automate, and learn. Connected by a single vision: your success.')}</p></Reveal>
    <div className="grid gap-4 md:grid-cols-6">{SERVICES.map((service, index) => <Reveal key={service.slug} className={index < 2 ? 'md:col-span-3' : 'md:col-span-2'}>
      <Link to={`/solutions/${service.slug}`} {...tilt} className={`service-card fx-card glass group relative flex h-full flex-col overflow-hidden p-7 ${index === 0 ? 'service-featured' : ''}`}>
        <div className="mb-8 flex items-center justify-between"><span className="icon-tile"><service.icon size={23} aria-hidden="true" /></span><span className="font-display text-sm text-muted-foreground">/ {number(index + 1, { minimumIntegerDigits: 2 })}</span></div>
        <h3 className="mb-3 text-xl font-semibold leading-8">{t(service.title)}</h3>
        <p className="mb-6 flex-1 text-base leading-7 text-muted-foreground">{t(service.description)}</p>
        <div className="mb-7 flex flex-wrap gap-2">{service.tags.slice(0, 2).map(tag => <span className="rounded-lg border border-border bg-background/30 px-3 py-1.5 text-xs text-muted-foreground" key={tag}>{t(tag)}</span>)}</div>
        <span className="flex min-h-11 items-center justify-between gap-3 border-t border-border pt-4 text-base font-medium">{t('Discover solutions')}<ArrowUpRight size={19} className="directional-icon shrink-0 text-accent" /></span>
      </Link>
    </Reveal>)}</div>
  </div></section>;
}
