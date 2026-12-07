import { useState, useId } from 'react';
import { Code2, BrainCircuit, Layers3 } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';

export default function HeroOrb() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const { t } = useLanguage();
  const id = useId().replace(/:/g, '');
  return <div className="orb-scene relative mx-auto flex aspect-square w-full max-w-[570px] items-center justify-center" onMouseMove={event => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    setTilt({ x: (event.clientY - rect.top - rect.height / 2) / 40, y: (event.clientX - rect.left - rect.width / 2) / 40 });
  }} onMouseLeave={() => setTilt({ x: 0, y: 0 })}>
    <span className="orb-aura pointer-events-none absolute inset-[15%] rounded-full" />
    <svg role="img" aria-label={t("Dimensional violet technology sphere connecting Teqnify's capabilities")} viewBox="0 0 600 600" className="orb-art w-full" style={{ transform: `rotateX(${-tilt.x}deg) rotateY(${tilt.y}deg)` }}>
      <defs>
        <radialGradient id={`${id}-sphere`} cx="35%" cy="25%"><stop stopColor="hsl(var(--orb-light))" /><stop offset=".55" stopColor="hsl(var(--orb-dark))" /><stop offset="1" stopColor="hsl(var(--background))" /></radialGradient>
        <linearGradient id={`${id}-orbit`}><stop stopColor="hsl(var(--accent))" /><stop offset=".4" stopColor="hsl(var(--primary))" /><stop offset=".72" stopColor="hsl(var(--orb-shine))" /><stop offset="1" stopColor="hsl(var(--orb-light))" /></linearGradient>
        <radialGradient id={`${id}-halo`}><stop stopColor="hsl(var(--primary))" stopOpacity=".28" /><stop offset="1" stopColor="hsl(var(--primary))" stopOpacity="0" /></radialGradient>
        <clipPath id={`${id}-ball`}><circle cx="300" cy="300" r="151" /></clipPath>
      </defs>
      <circle cx="300" cy="300" r="275" fill={`url(#${id}-halo)`} />
      <g fill="none" stroke="hsl(var(--accent))" strokeOpacity=".2"><ellipse cx="300" cy="300" rx="265" ry="106" transform="rotate(-28 300 300)" /><ellipse cx="300" cy="300" rx="270" ry="170" transform="rotate(55 300 300)" /><circle cx="300" cy="300" r="244" strokeDasharray="2 9" /></g>
      <ellipse cx="300" cy="300" rx="222" ry="91" transform="rotate(-36 300 300)" fill="none" stroke={`url(#${id}-orbit)`} strokeWidth="24" />
      <circle cx="300" cy="300" r="151" fill={`url(#${id}-sphere)`} stroke="hsl(var(--primary))" strokeWidth="1" />
      <g clipPath={`url(#${id}-ball)`} fill="none" stroke="hsl(var(--accent))" strokeOpacity=".3">
        {[24, 55, 89, 123, 150].map(radius => <ellipse key={radius} cx="300" cy="300" rx={radius} ry="151" />)}
        {[-120, -88, -46, 0, 46, 88, 120].map(y => <ellipse key={y} cx="300" cy={300 + y} rx="151" ry={Math.max(12, 44 - Math.abs(y) / 4)} />)}
        <path d="M149 300h302M300 149v302" />
      </g>
      <path d="M122 424 C188 484 380 398 479 238" fill="none" stroke={`url(#${id}-orbit)`} strokeWidth="25" strokeLinecap="round" />
      <path d="M121 418 C185 475 380 393 478 232" fill="none" stroke="hsl(var(--orb-shine))" strokeWidth="2" strokeOpacity=".8" />
      <g fill="hsl(var(--orb-shine))"><circle cx="104" cy="200" r="4" /><circle cx="483" cy="113" r="3" /><circle cx="510" cy="373" r="5" /><circle cx="217" cy="517" r="3" /></g>
    </svg>
    <div className="orb-tag orb-tag-code"><Code2 size={20} className="shrink-0 text-accent" /><span>{t('Engineered for you')}</span></div>
    <div className="orb-tag orb-tag-ai"><BrainCircuit size={20} className="shrink-0 text-accent" /><span>{t('Intelligence, connected')}</span></div>
    <div className="orb-tag orb-tag-ecosystem"><Layers3 size={18} className="shrink-0 text-accent" /><span>{t('One limitless ecosystem')}</span></div>
  </div>;
}
