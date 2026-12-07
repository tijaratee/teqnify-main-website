import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import type { EnquiryValues } from '@/lib/validations';
interface Props { values: EnquiryValues; onReset: () => void }

export default function EnquirySuccess({ values, onReset }: Props) {
  const { t } = useLanguage();
  const body = `${t('Name')}: ${values.name}\n${t('Email')}: ${values.email}\n${t('Company')}: ${values.company || ''}\n${t('Interest')}: ${t(values.interest)}\n\n${values.message}`;
  const email = `mailto:contact@teqnify.tech?subject=${encodeURIComponent(`${t('Teqnify enquiry')}: ${t(values.interest)}`)}&body=${encodeURIComponent(body)}`;
  return <div className="glass form-panel flex flex-col items-start p-8" role="status">
    <span className="mb-6 rounded-2xl border border-success/30 bg-success/10 p-4"><CheckCircle2 size={32} className="text-success" /></span>
    <h2 className="mb-4 text-2xl font-semibold">{t('Your enquiry is ready.')}</h2>
    <p className="mb-6 leading-7 text-muted-foreground">{t('This preview saved your enquiry locally, but has not sent it to Teqnify. Send it by email or contact us on WhatsApp to reach our team.')}</p>
    <a className="primary-button" href={email}>{t('Send by email')}<ArrowUpRight size={17} className="directional-icon" /></a>
    <button type="button" className="mt-4 min-h-11 text-base text-muted-foreground hover:text-accent" onClick={onReset}>{t('Create another enquiry')}</button>
  </div>;
}
