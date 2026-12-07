import Reveal from '@/components/features/Reveal';
import { useLanguage } from '@/hooks/useLanguage';

export default function ProcessSection() {
  const { t, number } = useLanguage();
  const steps = [{ title: 'Discover', description: 'We listen, understand your goals, and define what success looks like.' }, { title: 'Design', description: 'A clear strategy and tailored solution, built around your needs.' }, { title: 'Deliver', description: 'The right expertise, transparent progress, and quality at every step.' }, { title: 'Grow', description: 'Ongoing support and a partnership that evolves with your ambitions.' }];
  return <section className="section"><div className="shell">
    <Reveal className="mb-12"><p className="eyebrow mb-4">{t('A clear path forward')}</p><h2 className="section-title">{t('Big ideas. Thoughtful execution.')}</h2></Reveal>
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{steps.map((step, index) => <Reveal key={step.title} className="process-step relative border-t border-border pt-6">
      <span className="font-display text-sm text-accent">{number(index + 1, { minimumIntegerDigits: 2 })} /</span><h3 className="mb-3 mt-5 text-xl font-semibold">{t(step.title)}</h3>
      <p className="text-base leading-7 text-muted-foreground">{t(step.description)}</p>
    </Reveal>)}</div>
  </div></section>;
}
