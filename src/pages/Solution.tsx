import { useParams, Link } from 'react-router-dom';
import { ArrowRight, Check, ArrowLeft } from 'lucide-react';
import { SERVICES } from '@/constants/business';
import NotFound from '@/pages/NotFound';
import ContactCTA from '@/components/features/ContactCTA';
import Reveal from '@/components/features/Reveal';
import { BlurWords, useTilt } from '@/components/features/Motion';
import { useLanguage } from '@/hooks/useLanguage';

export default function Solution() {
  const { slug } = useParams();
  const { t, number } = useLanguage();
  const tilt = useTilt(4, 6);
  const service = SERVICES.find(item => item.slug === slug);
  if (!service) return <NotFound />;
  const benefits = [{ title: 'Built around you', description: 'We understand your goals before recommending the right approach.' }, { title: 'Clear at every step', description: 'A collaborative process with transparent communication and practical milestones.' }, { title: 'A lasting partnership', description: 'Expert guidance and support as your needs and ambitions evolve.' }];
  return <main><section className="hero-glow section"><div className="shell">
    <Link to="/#solutions" className="mb-10 inline-flex min-h-11 items-center gap-2 text-base text-muted-foreground hover:text-accent"><ArrowLeft size={17} className="directional-icon" />{t('All solutions')}</Link>
    <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]"><Reveal><p className="eyebrow mb-5">{number(Number(service.number), { minimumIntegerDigits: 2 })} / {t(service.title)}</p>
      <h1 className="page-title"><BlurWords text={t(service.short)} wordClassName="fx-gradient-text" /></h1><p className="my-7 max-w-xl text-lg leading-8 text-muted-foreground">{t(service.description)}</p>
      <Link to={`/contact?interest=${encodeURIComponent(service.title)}`} className="primary-button fx-shine">{t(slug === 'academy' ? 'Explore learning opportunities' : slug === 'saas' ? 'Request a product demo' : 'Discuss your requirements')}<ArrowRight size={17} className="directional-icon" /></Link>
      <div className="mt-8 flex flex-wrap gap-2">{service.tags.map(tag => <span key={tag} className="rounded-full border border-border px-4 py-2 text-sm text-muted-foreground">{t(tag)}</span>)}</div>
    </Reveal><Reveal {...tilt} className="glass form-panel fx-card p-6 sm:p-8"><span className="icon-tile mb-7"><service.icon size={28} /></span><h2 className="mb-6 text-2xl font-semibold">{t('What we can do for you')}</h2>
      <ul className="space-y-5">{service.offerings.map(offering => <li key={offering} className="flex gap-3 text-base leading-7"><Check size={18} className="mt-1 shrink-0 text-accent" /><span>{t(offering)}</span></li>)}</ul>
    </Reveal></div>
  </div></section>
    {slug === 'software-it' && <div className="shell pb-20"><p className="eyebrow mb-5">{t('The right technology for the right challenge')}</p><div className="flex flex-wrap gap-3">{['React', 'Node.js', 'Python', 'Laravel', 'Express', 'MongoDB', 'PostgreSQL', 'SQL', 'Oracle', 'React Native', 'Flutter', 'Cloud & DevOps'].map(tech => <span key={tech} className="glass !rounded-lg px-4 py-3 text-base text-muted-foreground"><bdi>{t(tech)}</bdi></span>)}</div></div>}
    <section className="shell pb-20"><Reveal className="grid gap-6 md:grid-cols-3">{benefits.map(benefit => <div className="border-t border-border pt-6" key={benefit.title}><h2 className="mb-3 text-xl font-semibold">{t(benefit.title)}</h2><p className="text-base leading-7 text-muted-foreground">{t(benefit.description)}</p></div>)}</Reveal></section><ContactCTA />
  </main>;
}
