import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { WHATSAPP_URL } from '@/constants/business';
import Reveal from '@/components/features/Reveal';
import { BlurWords, FloatingOrbs } from '@/components/features/Motion';
import { useLanguage } from '@/hooks/useLanguage';

export default function ContactCTA() {
  const { t } = useLanguage();
  return <section className="shell pb-20"><Reveal className="glass cta-panel fx-card relative overflow-hidden !border-primary/30 p-8 md:p-14">
    <FloatingOrbs className="opacity-50" />
    <div className="cta-ring pointer-events-none absolute -top-20 h-96 w-96 rounded-full border border-primary/20" aria-hidden="true" />
    <div className="cta-ring-inner pointer-events-none absolute -top-8 h-72 w-72 rounded-full border border-primary/20" aria-hidden="true" />
    <p className="eyebrow relative mb-4">{t('Make your next move')}</p>
    <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-end"><div>
      <h2 className="section-title">
        <span className="block"><BlurWords text={t('Something great')} whenVisible /></span>
        <span className="block"><BlurWords text={t('starts with a conversation.')} baseDelay={100} whenVisible /></span>
      </h2>
      <p className="mt-4 text-base leading-7 text-muted-foreground">{t("Bring your vision. We'll bring the possibilities.")}</p>
    </div><div className="flex shrink-0 flex-col gap-3">
      <Link to="/contact" className="primary-button fx-shine">{t("Let's talk")}<ArrowUpRight size={19} className="directional-icon" /></Link>
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center justify-center gap-2 text-base hover:text-accent">{t('Or connect on WhatsApp')}<ArrowRight size={16} className="directional-icon" /></a>
    </div></div>
  </Reveal></section>;
}
