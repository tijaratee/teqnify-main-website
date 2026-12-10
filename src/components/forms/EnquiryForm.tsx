import { useState, useMemo, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { ArrowUpRight, AlertCircle, ShieldCheck } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { createEnquirySchema, type EnquiryValues } from '@/lib/validations';
import { SERVICES } from '@/constants/business';
import { useLanguage } from '@/hooks/useLanguage';
import EnquiryField from '@/components/forms/EnquiryField';
import EnquirySuccess from '@/components/forms/EnquirySuccess';

export default function EnquiryForm() {
  const [params] = useSearchParams();
  const { t, language } = useLanguage();
  const [done, setDone] = useState<EnquiryValues | null>(null);
  const interests = [...SERVICES.map(service => service.title), 'Business solutions', 'Hiring and staffing', 'Academy enrolment', 'Careers', 'General enquiry'];
  const initial = params.get('interest') || '';
  const product = params.get('product');
  const generated = product ? `${t("I'd like a demo of")} ${t(product)} ${t('with a')} ${t(params.get('billing') === 'yearly' ? 'yearly subscription.' : 'monthly subscription.')}` : '';
  const previousGenerated = useRef(generated);
  const schema = useMemo(() => createEnquirySchema(t), [t]);
  const form = useForm<EnquiryValues>({ resolver: zodResolver(schema), defaultValues: { name: '', email: '', company: '', interest: interests.includes(initial) ? initial : '', consent: false, message: generated } });
  const { register, handleSubmit, formState: { errors, isSubmitting, isSubmitted }, setValue, watch, reset, trigger, getValues } = form;
  useEffect(() => {
    if (getValues('message') === previousGenerated.current) setValue('message', generated);
    previousGenerated.current = generated;
  }, [generated, getValues, setValue]);
  useEffect(() => { if (isSubmitted) void trigger(); }, [language, isSubmitted, trigger]);
  useEffect(() => { if (interests.includes(initial)) setValue('interest', initial); }, [initial, setValue]);
  const submit = (data: EnquiryValues) => {
    try {
      const parsed: unknown = JSON.parse(localStorage.getItem('teqnify-enquiries') || '[]');
      const previous: unknown[] = Array.isArray(parsed) ? parsed : [];
      localStorage.setItem('teqnify-enquiries', JSON.stringify([...previous, { ...data, createdAt: new Date().toISOString() }]));
    } catch { toast.error(t('Unable to save on this device. You can still send your enquiry by email.')); return; }
    console.log('Demo enquiry saved locally'); setDone(data);
    toast.success(t('Demo enquiry saved on this device. Contact us directly to reach our team.'));
  };
  if (done) return <EnquirySuccess values={done} onReset={() => { reset({ name: '', email: '', company: '', interest: interests.includes(initial) ? initial : '', consent: false, message: generated }); previousGenerated.current = generated; setDone(null); }} />;
  return <FormProvider {...form}><form onSubmit={handleSubmit(submit)} className="glass form-panel fx-card--static space-y-6 p-6 md:p-8" noValidate>
    <div className="border-b border-border pb-5"><h2 className="text-2xl font-semibold leading-9">{t('Tell us what you have in mind.')}</h2><p className="mt-2 text-base text-muted-foreground">{t('All great partnerships start here.')}</p></div>
    <div className="grid gap-5 sm:grid-cols-2"><EnquiryField name="name" label="Full name" placeholder="Your full name" /><EnquiryField name="email" label="Email address" placeholder="you@company.com" /></div>
    <EnquiryField name="company" label="Company / organization" placeholder="Your organization" optional />
    <div><label htmlFor="interest" className="mb-2 block text-base font-medium">{t("I'm interested in")} <span className="text-accent">*</span></label>
      <select id="interest" {...register('interest')} className="field" aria-invalid={!!errors.interest} aria-describedby={errors.interest ? 'interest-error' : undefined}><option value="">{t('Choose an area of interest')}</option>{interests.map(interest => <option key={interest} value={interest}>{t(interest)}</option>)}</select>
      {errors.interest && <p id="interest-error" role="alert" className="mt-2 flex items-center gap-2 text-sm text-destructive"><AlertCircle size={16} />{errors.interest.message}</p>}
    </div><EnquiryField name="message" label="Your message" placeholder="Share your goals, requirements, or questions..." />
    <div><div className="flex items-start gap-3"><div className="flex h-11 w-11 shrink-0 items-center justify-center"><Checkbox id="consent" checked={watch('consent')} onCheckedChange={value => setValue('consent', value === true, { shouldValidate: true })} aria-invalid={!!errors.consent} aria-describedby={errors.consent ? 'consent-error' : undefined} className="h-6 w-6 rounded-md" /></div>
      <label htmlFor="consent" className="min-h-11 cursor-pointer text-base leading-7 text-muted-foreground">{t('I agree to be contacted by Teqnify regarding this enquiry.')}</label></div>
      {errors.consent && <p id="consent-error" role="alert" className="mt-2 flex items-center gap-2 text-sm text-destructive"><AlertCircle size={16} />{errors.consent.message}</p>}
    </div><button type="submit" disabled={isSubmitting} className="primary-button fx-shine w-full">{t(isSubmitting ? 'Saving...' : 'Save enquiry')}<ArrowUpRight size={18} className="directional-icon" /></button>
    <div className="flex items-start gap-2 rounded-xl border border-border bg-background/40 p-3"><ShieldCheck size={18} className="mt-1 shrink-0 text-accent" /><p className="text-sm leading-6 text-muted-foreground">{t('Demo form: saved on this device only. No message is sent.')}<br />{t('Use email or WhatsApp for a direct enquiry.')}</p></div>
  </form></FormProvider>;
}
