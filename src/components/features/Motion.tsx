import { useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';

/** True when the visitor has asked the OS to reduce motion. */
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** True for touch-first devices where tilt would feel unstable. */
const isCoarsePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: none), (pointer: coarse)').matches;

/** Animated count-up used by the process steps. */
export function useCountUp(target: number, duration = 1200, enabled = true) {
  const [value, setValue] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!enabled) return;
    if (started.current) {
      setValue(target);
      return;
    }
    started.current = true;

    if (prefersReducedMotion()) {
      setValue(target);
      return;
    }

    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, enabled]);

  return value;
}

/** Tracks whether an element has scrolled into view (fires once). */
export function useInView<T extends HTMLElement>(threshold = 0.3) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;

    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, inView]);

  return { ref, inView };
}

/**
 * Pointer-driven 3D tilt plus a cursor-following spotlight.
 * Writes directly to the element so there is no re-render per frame.
 */
export function useTilt(maxTiltX = 5, maxTiltY = 7) {
  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion() || isCoarsePointer()) return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    el.style.setProperty('--mx', `${px * 100}%`);
    el.style.setProperty('--my', `${py * 100}%`);
    el.style.transform = `perspective(1000px) rotateX(${(0.5 - py) * maxTiltX}deg) rotateY(${(px - 0.5) * maxTiltY}deg) translateY(-4px)`;
  };

  const handleMouseLeave = (event: MouseEvent<HTMLElement>) => {
    const el = event.currentTarget;
    el.style.transform = '';
    el.style.removeProperty('--mx');
    el.style.removeProperty('--my');
  };

  return { onMouseMove: handleMouseMove, onMouseLeave: handleMouseLeave };
}

/** Splits text into words that blur-and-rise into place. */
export function BlurWords({
  text,
  className = '',
  baseDelay = 0,
  wordClassName = '',
  whenVisible = false,
}: {
  text: string;
  className?: string;
  baseDelay?: number;
  wordClassName?: string;
  /** Delay the animation until the text scrolls into view. */
  whenVisible?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(() => !whenVisible || prefersReducedMotion());

  useEffect(() => {
    if (!whenVisible || active) return;
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setActive(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [whenVisible, active]);

  const words = text.split(' ');
  return (
    <span ref={ref} className={className}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className={`${active ? 'fx-blur-word' : 'fx-blur-pending'} ${wordClassName}`}
          style={active ? { animationDelay: `${baseDelay + index * 70}ms` } : undefined}
        >
          {word}
          {index < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </span>
  );
}

/** Decorative drifting orbs used behind hero and feature panels. */
export function FloatingOrbs({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <span className="fx-orb -left-24 -top-24 h-[320px] w-[320px] bg-primary/40" />
      <span className="fx-orb fx-orb--slow -right-16 top-10 h-[260px] w-[260px] bg-accent/25" />
      <span className="fx-orb fx-orb--delay bottom-0 left-1/3 h-[220px] w-[220px] bg-primary/20" />
    </div>
  );
}
