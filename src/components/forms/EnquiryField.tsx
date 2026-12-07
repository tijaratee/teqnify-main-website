import { AlertCircle } from 'lucide-react';
import { useFormContext } from 'react-hook-form';
import { useLanguage } from '@/hooks/useLanguage';
import type { EnquiryValues } from '@/lib/validations';
interface Props { name: 'name' | 'email' | 'company' | 'message'; label: string; placeholder: string; optional?: boolean }

export default function EnquiryField({ name, label, placeholder, optional }: Props) {
  const { t } = useLanguage();
  const { register, formState: { errors } } = useFormContext<EnquiryValues>();
  const error = errors[name];
  const props = { id: name, className: 'field', placeholder: t(placeholder), 'aria-invalid': !!error, 'aria-describedby': error ? `${name}-error` : undefined, ...register(name) };
  return <div>
    <label htmlFor={name} className="mb-2 block text-base font-medium">{t(label)} {optional ? <span className="text-sm text-muted-foreground">{t('(optional)')}</span> : <span className="text-accent">*</span>}</label>
    {name === 'message' ? <textarea {...props} dir="auto" rows={4} className="field resize-y" /> : <input {...props} dir={name === 'email' ? 'ltr' : 'auto'}
      type={name === 'email' ? 'email' : 'text'} autoComplete={name === 'company' ? 'organization' : name} />}
    {error && <p id={`${name}-error`} role="alert" className="mt-2 flex items-start gap-2 text-sm text-destructive"><AlertCircle size={16} className="mt-0.5 shrink-0" />{error.message}</p>}
  </div>;
}
