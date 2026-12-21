'use client';

/**
 * "Follow 100 visitors" scene. The three.js code (lib/order-flow.mjs, built from
 * anim/order-flow.js) loads only when the section comes near the screen.
 */
import { useEffect, useRef, type ReactNode } from 'react';

export default function OrderFlow({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    const io = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const { mount } = await import('@/lib/order-flow.mjs');
      if (!cancelled) cleanup = mount(el);
    }, { rootMargin: '400px 0px' });
    io.observe(el);
    return () => { cancelled = true; io.disconnect(); cleanup?.(); };
  }, []);

  return <div ref={ref} className={className}>{children}</div>;
}
