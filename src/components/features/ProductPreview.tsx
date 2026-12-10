import { BarChart3, Activity, Truck, GraduationCap, Check, ArrowUpRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTilt } from '@/components/features/Motion';
import { useLanguage } from '@/hooks/useLanguage';
interface Props { name: string; category: string; icon: LucideIcon; yearly: boolean }
export const PRODUCTS = [
  { name: 'Enterprise ERP & CRM', category: 'Business management', icon: BarChart3 },
  { name: 'Healthcare Management', category: 'Hospitals & clinics', icon: Activity },
  { name: 'Logistics & Delivery', category: 'Fleet & fulfillment', icon: Truck },
  { name: 'School Management', category: 'Education & administration', icon: GraduationCap },
];

export default function ProductPreview({ name, category, icon: Icon, yearly }: Props) {
  const { t } = useLanguage();
  const tilt = useTilt(4, 6);
  return <article {...tilt} className="glass product-card fx-card h-full overflow-hidden">
    <div className="product-art px-5 pt-6"><div className="rounded-t-xl border border-border bg-background p-4">
      <div className="mb-4 flex items-center gap-2 border-b border-border pb-3"><Icon size={17} className="shrink-0 text-accent" /><span className="text-xs font-medium">{t(name)}</span></div>
      <p className="mb-3 text-[10px] uppercase tracking-wider text-muted-foreground">{t('PLATFORM PREVIEW')}</p>
      <div className="grid grid-cols-3 gap-2">{['Overview', 'Operations', 'Insights'].map((label, index) => <div key={label} className="rounded-md bg-secondary p-2">
        <div className="mb-2 text-[10px] text-muted-foreground">{t(label)}</div><div className={`h-1.5 rounded-full ${index === 0 ? 'w-4/5 bg-primary' : 'w-3/5 bg-accent/50'}`} />
      </div>)}</div>
      <div className="mt-4 flex h-14 items-end gap-2" aria-hidden="true">{[28, 48, 36, 65, 52, 82, 70, 95, 86, 100].map((height, index) => <div key={index} className="flex-1 rounded-t-sm bg-primary/40" style={{ height: `${height}%` }} />)}</div>
    </div></div>
    <div className="flex flex-1 flex-col p-6"><p className="mb-2 text-sm text-accent">{t(category)}</p><h3 className="mb-3 text-xl font-semibold leading-8">{t(name)}</h3>
      <p className="mb-5 flex-1 text-base leading-7 text-muted-foreground">{t('Tailored to your operation. Ready to scale.')}</p>
      <div className="mb-5 flex items-center gap-2 text-sm text-muted-foreground"><Check size={16} className="shrink-0 text-success" />{t(yearly ? 'Yearly subscription available' : 'Monthly subscription available')}</div>
      <Link to={`/contact?interest=SaaS%20Products&product=${encodeURIComponent(name)}&billing=${yearly ? 'yearly' : 'monthly'}`} className="flex min-h-11 items-center justify-between gap-3 border-t border-border pt-4 text-base font-medium hover:text-accent">{t('Request a demo')}<ArrowUpRight size={17} className="directional-icon shrink-0 text-accent" /></Link>
    </div>
  </article>;
}
