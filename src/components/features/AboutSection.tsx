import { Globe2, ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from '@/components/features/Reveal';
import { BlurWords, useTilt } from '@/components/features/Motion';
import { useLanguage } from '@/hooks/useLanguage';

export default function AboutSection() {
  const { t } = useLanguage();
  const tilt = useTilt(4, 5);
  const regions = [{ region: 'GCC', text: 'Bahrain · Saudi Arabia · UAE · Qatar · Kuwait · Oman' }, { region: 'United Kingdom', text: 'Technology and talent without boundaries' }, { region: 'United States', text: 'Digital solutions for ambitious businesses' }, { region: 'Canada', text: 'Engineering, workforce and learning' }];
  return <section id="about" className="section border-y border-border bg-card/40"><div className="shell grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
    <Reveal><p className="eyebrow mb-4">{t('Local roots. Global ambition.')}</p>
      <h2 className="section-title">
        <span className="block"><BlurWords text={t('Built in Bahrain.')} whenVisible /></span>
        <span className="block text-accent"><BlurWords text={t('Built for everywhere.')} baseDelay={100} whenVisible /></span>
      </h2>
      <p className="mt-6 text-base leading-8 text-muted-foreground">{t('Teqnify Technology Solutions brings engineering, talent, intelligence, and learning together. We partner with businesses and individuals to turn challenges into lasting opportunities.')}</p>
      <div className="mt-7 flex items-center gap-2 text-sm"><MapPin size={18} className="shrink-0 text-accent" />{t('Bahrain headquarters · Worldwide remote delivery')}</div>
      <Link className="mt-5 inline-flex min-h-11 items-center gap-2 text-base text-accent hover:opacity-80" to="/contact">{t('Meet your next technology partner')}<ArrowRight size={17} className="directional-icon shrink-0" /></Link>
    </Reveal>
    <Reveal {...tilt} className="glass fx-card region-panel relative overflow-hidden p-6 sm:p-8"><Globe2 className="region-globe pointer-events-none absolute -top-8 h-72 w-72 text-primary/15" strokeWidth={.5} aria-hidden="true" />
      <p className="eyebrow relative mb-8">{t('Connected across borders')}</p>
      <div className="relative grid grid-cols-1 gap-8 sm:grid-cols-2">{regions.map(region => <div key={region.region}>
        <span className="mb-3 block h-1 w-6 rounded-full bg-primary" /><h3 className="mb-2 text-lg font-semibold">{t(region.region)}</h3>
        <p className="text-base leading-7 text-muted-foreground">{t(region.text)}</p>
      </div>)}</div>
    </Reveal>
  </div></section>;
}
