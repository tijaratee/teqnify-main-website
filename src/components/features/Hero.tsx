import { ArrowRight, ArrowDown, Globe2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import HeroOrb from '@/components/features/HeroOrb';
import { BlurWords, FloatingOrbs } from '@/components/features/Motion';
import { useLanguage } from '@/hooks/useLanguage';

export default function Hero() {
  const { t } = useLanguage();
  return <section className="hero-glow relative overflow-hidden">
    <div className="hero-grid pointer-events-none absolute inset-0" />
    <FloatingOrbs className="opacity-70" />
    <div className="shell relative grid items-center gap-4 pb-12 pt-12 lg:min-h-[740px] lg:grid-cols-[1.1fr_1fr] lg:py-20">
      <div className="relative z-10">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-medium text-accent"><span className="h-1.5 w-1.5 rounded-full bg-accent" />{t('Your next chapter starts here')}</div>
        <h1 className="hero-title font-semibold">
          <span className="block"><BlurWords text={t('Technology.')} /></span>
          <span className="block"><BlurWords text={t('Talent.')} baseDelay={80} /></span>
          <span className="block"><BlurWords text={t('Transformation.')} baseDelay={160} wordClassName="fx-gradient-text" /></span>
        </h1>
        <p className="mb-8 mt-6 max-w-lg text-base leading-8 text-muted-foreground lg:text-lg">{t('From ambitious ideas to meaningful impact.')}<br className="hidden sm:block" /> {t('We build the technology, connect the talent, and equip the people that move your business forward.')}</p>
        <div className="flex flex-wrap items-center gap-4"><Link to="/contact" className="primary-button fx-shine">{t("Let's build what's next")}<ArrowRight size={18} className="directional-icon" /></Link>
          <Link to="/#solutions" className="inline-flex min-h-12 items-center gap-2 px-2 text-base hover:text-accent">{t('Explore our solutions')}<ArrowDown size={16} /></Link></div>
        <div className="mt-10 flex items-center gap-2 text-sm text-muted-foreground"><Globe2 size={17} className="shrink-0 text-accent" />{t('Rooted in Bahrain. Connected to the world.')}</div>
      </div><HeroOrb />
    </div>
    <div className="shell relative flex flex-col justify-between gap-4 border-t border-border py-6 text-xs sm:flex-row sm:items-center">
      <span className="text-muted-foreground">{t('ONE PARTNER.')} <span className="ms-2 font-medium text-foreground">{t('ENDLESS POSSIBILITIES.')}</span></span>
      <span className="flex flex-wrap items-center gap-x-6 gap-y-3 text-muted-foreground">{['GCC', 'United Kingdom', 'United States', 'Canada'].map(region => <span key={region}>{t(region)}</span>)}</span>
    </div>
  </section>;
}
