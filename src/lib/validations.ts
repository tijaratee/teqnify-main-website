import { z } from 'zod';
import type { Translate } from '@/lib/language';

export const createEnquirySchema = (t: Translate) => z.object({
  name: z.string().trim().min(2, t('Please enter your full name.')).max(100, t('Please use no more than 100 characters.')),
  email: z.string().trim().email(t('Please enter a valid email address.')),
  company: z.string().trim().max(150, t('Please use no more than 150 characters.')).optional(),
  interest: z.string().min(1, t('Please choose an area of interest.')),
  message: z.string().trim().min(15, t('Please share at least 15 characters about your enquiry.')).max(5000, t('Please use no more than 5000 characters.')),
  consent: z.boolean().refine(value => value, t('Please agree so we can contact you about your enquiry.')),
});
export type EnquiryValues = z.infer<ReturnType<typeof createEnquirySchema>>;
