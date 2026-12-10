import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductPreview, { PRODUCTS } from '@/components/features/ProductPreview';
import Reveal from '@/components/features/Reveal';
import { BlurWords } from '@/components/features/Motion';
import { useLanguage } from '@/hooks/useLanguage';

export default function ProductsSection() {
  const [yearly, setYearly] = useState(false);
  const { t } = useLanguage();
  return <section id="products" className="section border-y border-border bg-card/40"><div className="shell">
    <Reveal className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end"><div>
      <p className="eyebrow mb-4">{t('Our SaaS products')}</p><h2 className="section-title">
        <span className="block"><BlurWords text={t('Less complexity.')} whenVisible /></span>
        <span className="block"><BlurWords text={t('More possibility.')} baseDelay={100} whenVisible /></span>
      </h2>
      <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">{t('Industry-ready systems for the way you work. Choose a flexible subscription and let us handle the technology.')}</p>
    </div><div className="flex w-fit shrink-0 gap-1 rounded-xl border border-border bg-background p-1" role="group" aria-label={t('Subscription preference')}>
      {['Monthly', 'Yearly'].map((label, index) => <button key={label} type="button" aria-pressed={yearly === Boolean(index)} onClick={() => setYearly(Boolean(index))} className={`min-h-11 rounded-lg px-5 text-base font-medium ${yearly === Boolean(index) ? 'border border-primary/30 bg-primary/15 text-accent' : 'border border-transparent text-muted-foreground hover:bg-secondary'}`}>{t(label)}</button>)}
    </div></Reveal>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{PRODUCTS.map(product => <Reveal key={product.name} className="h-full"><ProductPreview {...product} yearly={yearly} /></Reveal>)}</div>
    <div className="mt-8 flex flex-wrap items-center justify-between gap-4"><p className="text-base text-muted-foreground">{t('Also serving restaurants, oil & gas, and specialized industries.')}</p>
      <Link to="/solutions/saas" className="flex min-h-11 items-center gap-2 text-base text-accent hover:opacity-80">{t('Find your business solution')}<ArrowRight size={17} className="directional-icon" /></Link>
    </div>
  </div></section>;
}
