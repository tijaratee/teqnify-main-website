import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import Brand from '@/components/layout/Brand';
import { SERVICES, SOCIALS, WHATSAPP_URL, PORTAL_URL } from '@/constants/business';
import { useLanguage } from '@/hooks/useLanguage';

export default function Footer() {
  const { t, number } = useLanguage();
  return <footer className="border-t border-border bg-card/30"><div className="shell grid gap-10 py-14 sm:grid-cols-2 xl:grid-cols-[1.3fr_1.1fr_1.2fr_1fr]">
    <div><Brand /><p className="mt-5 max-w-xs text-base leading-7 text-muted-foreground">{t('Technology that empowers.')}<br />{t('Talent that transforms.')}<br />{t('Learning that opens doors.')}</p>
      <div className="mt-5 flex flex-wrap gap-3">{SOCIALS.map(social => <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-1 text-sm text-muted-foreground hover:text-accent">{t(social.name)}<ArrowUpRight size={14} className="directional-icon" /></a>)}</div>
    </div>
    <div><h3 className="mb-4 text-base font-semibold">{t('Our ecosystem')}</h3><div className="flex flex-col text-sm text-muted-foreground">{SERVICES.map(service => <Link className="flex min-h-11 items-center py-2 hover:text-accent" key={service.slug} to={`/solutions/${service.slug}`}>{t(service.title)}</Link>)}</div></div>
    <div><h3 className="mb-4 text-base font-semibold">{t('Stay connected')}</h3><div className="flex flex-col text-sm text-muted-foreground">
      <a className="flex min-h-11 items-center hover:text-accent" href="mailto:contact@teqnify.tech"><bdi dir="ltr">contact@teqnify.tech</bdi></a>
      <a className="flex min-h-11 items-center hover:text-accent" href="mailto:contactteqnify@gmail.com"><bdi dir="ltr">contactteqnify@gmail.com</bdi></a>
      <a className="flex min-h-11 items-center hover:text-accent" href="tel:+97334112857"><bdi dir="ltr">+973 3411 2857</bdi></a>
      <span className="py-3 leading-6">{t('Bahrain · Serving worldwide')}</span>
    </div></div>
    <div><h3 className="mb-4 text-base font-semibold">{t('Your next step')}</h3><div className="flex flex-col text-sm text-muted-foreground">
      <Link className="flex min-h-11 items-center hover:text-accent" to="/contact">{t('Start a conversation')}</Link>
      <Link className="flex min-h-11 items-center hover:text-accent" to="/contact?interest=Careers">{t('Join our team')}</Link>
      <a href={PORTAL_URL} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2 hover:text-accent">{t('Access your portal')}<ArrowUpRight size={14} className="directional-icon" /></a>
    </div></div>
  </div><div className="shell flex flex-wrap justify-between gap-3 border-t border-border py-6 text-xs leading-6 text-muted-foreground">
    <span>© {number(new Date().getFullYear(), { useGrouping: false })} {t('Teqnify Technology Solutions')}. {t('All rights reserved.')}</span><span>{t('Engineered with purpose. Designed for impact.')}</span>
  </div>
    <a aria-label={t('Chat with Teqnify on WhatsApp')} href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="whatsapp-float fixed bottom-6 z-40 flex h-14 w-14 items-center justify-center rounded-2xl border border-success/35 bg-card text-success shadow-xl hover:-translate-y-1"><MessageCircle size={25} /></a>
  </footer>;
}
