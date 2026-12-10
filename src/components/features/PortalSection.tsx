import { ArrowUpRight, Check } from 'lucide-react';
import { PORTAL_URL } from '@/constants/business';
import Reveal from '@/components/features/Reveal';
import PortalPreview from '@/components/features/PortalPreview';
import { BlurWords } from '@/components/features/Motion';
import { useLanguage } from '@/hooks/useLanguage';

export default function PortalSection() {
  const { t } = useLanguage();
  return <section className="section overflow-hidden"><div className="shell grid items-center gap-12 lg:grid-cols-2">
    <Reveal><p className="eyebrow mb-4">{t('Connected. Transparent. In control.')}</p>
      <h2 className="section-title">
        <span className="block"><BlurWords text={t('Your entire journey.')} whenVisible /></span>
        <span className="block text-muted-foreground"><BlurWords text={t('One connected portal.')} baseDelay={100} whenVisible /></span>
      </h2>
      <p className="mb-6 mt-6 max-w-lg text-base leading-7 text-muted-foreground">{t('A dedicated space for clients, students, teachers, and employees. Stay connected to the work that matters, wherever you are.')}</p>
      <ul className="mb-8 grid gap-4 text-base sm:grid-cols-2">{['Projects & milestones', 'Payments & invoices', 'Support & conversations', 'Teams & recruitment', 'SaaS subscriptions', 'Courses & learning'].map(label => <li key={label} className="flex items-center gap-2"><Check size={17} className="shrink-0 text-accent" />{t(label)}</li>)}</ul>
      <a href={PORTAL_URL} target="_blank" rel="noopener noreferrer" className="portal-button fx-shine">{t('Enter your Teqnify portal')}<ArrowUpRight size={17} className="directional-icon" /></a>
      <p className="mt-3 text-sm text-muted-foreground">{t('Existing members · Opens in a new tab')}</p>
    </Reveal><Reveal><PortalPreview /></Reveal>
  </div></section>;
}
