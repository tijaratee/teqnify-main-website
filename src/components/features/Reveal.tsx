import { useRef,useEffect,useState } from 'react';
import type { ReactNode } from 'react';
interface Props { children:ReactNode; className?:string; }
export default function Reveal({children,className=''}:Props) { const ref=useRef<HTMLDivElement>(null);const [pending,setPending]=useState(false);useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;setPending(true);const observer=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){setPending(false);observer.disconnect();}},{threshold:.08});if(ref.current)observer.observe(ref.current);return()=>observer.disconnect();},[]);return <div ref={ref} className={`reveal ${pending?'reveal-pending':''} ${className}`}>{children}</div>; }
