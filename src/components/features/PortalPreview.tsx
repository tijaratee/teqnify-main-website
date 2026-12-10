import { FolderKanban, MessageSquare, Receipt, LayoutDashboard } from 'lucide-react';
import { useTilt } from '@/components/features/Motion';
import { useLanguage } from '@/hooks/useLanguage';

export default function PortalPreview() {
  const { t, number } = useLanguage();
  const tilt = useTilt(3, 5);
  const items = [{ icon: LayoutDashboard, text: 'Overview' }, { icon: FolderKanban, text: 'Projects' }, { icon: MessageSquare, text: 'Messages' }, { icon: Receipt, text: 'Invoices' }];
  return <div {...tilt} className="glass portal-preview fx-card relative overflow-hidden !border-primary/30 p-5 sm:p-7">
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
      <span className="font-display text-lg font-semibold"><bdi>teqnify</bdi><span className="text-accent"> / {t('workspace')}</span></span>
      <span className="rounded-full border border-border px-2 py-1 text-[10px] text-muted-foreground">{t('ILLUSTRATIVE PREVIEW')}</span>
    </div>
    <div className="flex gap-5"><div className="hidden w-32 shrink-0 space-y-3 border-e border-border pe-4 text-sm text-muted-foreground sm:block">
      {items.map((item, index) => <div key={item.text} className={`flex items-center gap-2 py-2 ${index === 0 ? 'text-accent' : ''}`}><item.icon size={16} className="shrink-0" />{t(item.text)}</div>)}
    </div><div className="min-w-0 flex-1">
      <p className="mb-1 text-sm text-muted-foreground">{t('Your workspace')}</p><h3 className="mb-6 text-xl font-semibold">{t('Good things are taking shape.')}</h3>
      <div className="rounded-xl border border-primary/20 bg-background/50 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2"><span className="text-base font-medium">{t('Enterprise platform')}</span><span className="rounded-full bg-success/10 px-2 py-1 text-xs text-success">{t('In progress')}</span></div>
        <p className="mb-4 mt-2 text-sm text-muted-foreground">{t('Development · Phase 3 of 4')}</p>
        <div role="progressbar" aria-valuenow={75} aria-valuemin={0} aria-valuemax={100} aria-label={t('Overall progress')} className="h-2 rounded-full bg-secondary"><div className="h-full w-3/4 rounded-full bg-primary" /></div>
        <div className="mt-3 flex justify-between gap-2 text-sm text-muted-foreground"><span>{t('Overall progress')}</span><span className="font-semibold text-accent">{number(.75, { style: 'percent' })}</span></div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">{items.slice(2).map((item, index) => <div key={item.text} className="rounded-xl border border-border p-4"><item.icon size={19} className="mb-3 text-accent" /><p className="text-sm leading-6">{t(index === 0 ? 'Your team, connected' : 'Everything in one place')}</p></div>)}</div>
    </div></div>
  </div>;
}
