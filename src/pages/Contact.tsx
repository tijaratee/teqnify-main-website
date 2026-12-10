import { Mail, Phone, MapPin, ArrowUpRight, MessageCircle } from 'lucide-react';
import EnquiryForm from '@/components/forms/EnquiryForm';
import { SOCIALS, WHATSAPP_URL } from '@/constants/business';
import { BlurWords } from '@/components/features/Motion';
import { useLanguage } from '@/hooks/useLanguage';

export default function Contact() {
  const { t } = useLanguage();
  const contacts = [{ icon: Mail, label: 'Email us', value: 'contact@teqnify.tech', href: 'mailto:contact@teqnify.tech', literal: true }, { icon: Phone, label: 'Call us', value: '+973 3411 2857', href: 'tel:+97334112857', literal: true }, { icon: MessageCircle, label: 'WhatsApp', value: 'Start a conversation', href: WHATSAPP_URL, literal: false }];
  return <main className="hero-glow section"><div className="shell grid items-start gap-12 lg:grid-cols-[.9fr_1.1fr]">
    <div><p className="eyebrow mb-5">{t("Let's create something meaningful")}</p>
      <h1 className="page-title">
        <span className="block"><BlurWords text={t('Your vision.')} /></span>
        <span className="block text-accent"><BlurWords text={t('Our next conversation.')} baseDelay={100} /></span>
      </h1>
      <p className="mb-10 mt-6 max-w-md text-lg leading-8 text-muted-foreground">{t("A new project, the right talent, a smarter business, or your next skill. We're here to help you move forward.")}</p>
      <div className="space-y-5">{contacts.map(contact => <a key={contact.label} href={contact.href} target={contact.label === 'WhatsApp' ? '_blank' : undefined} rel="noopener noreferrer" className="group flex min-h-12 items-center gap-4 rounded-xl py-1 hover:text-accent">
        <span className="icon-tile shrink-0"><contact.icon size={21} /></span><span className="min-w-0 flex-1"><span className="mb-1 block text-sm text-muted-foreground">{t(contact.label)}</span><span className="text-base font-medium">{contact.literal ? <bdi dir="ltr">{contact.value}</bdi> : t(contact.value)}</span></span><ArrowUpRight size={17} className="directional-icon text-accent" />
      </a>)}
        <div className="flex items-center gap-4"><span className="icon-tile shrink-0"><MapPin size={21} /></span><span><span className="mb-1 block text-sm text-muted-foreground">{t('Our base')}</span>{t('Bahrain · Available worldwide')}</span></div>
      </div>
      <a href="mailto:contactteqnify@gmail.com" className="mt-6 inline-flex min-h-11 flex-wrap items-center gap-2 text-sm text-muted-foreground hover:text-accent">{t('Also at')} <bdi dir="ltr">contactteqnify@gmail.com</bdi></a>
      <div className="mt-7 flex flex-wrap gap-5 border-t border-border pt-5">{SOCIALS.map(social => <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-1 text-base text-muted-foreground hover:text-accent">{t(social.name)}<ArrowUpRight size={14} className="directional-icon" /></a>)}</div>
      <div className="mt-8 flex items-center gap-4 rounded-2xl border border-border bg-card/50 p-4"><img src="https://cdn-ai.onspace.ai/onspace/project/uploads/Tn2jNFickuNPE5vV9YG68e/TEQNIFY.png" alt={t('Original Teqnify Technology Solutions company logo')} loading="lazy" className="h-16 w-16 rounded-full" /><span className="text-base font-medium">{t('Teqnify Technology Solutions')}<br /><span className="text-sm font-normal text-muted-foreground">{t('Your technology partner.')}</span></span></div>
    </div><EnquiryForm />
  </div></main>;
}
