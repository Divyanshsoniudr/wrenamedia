'use client';

/** The Store check quiz (lib/store-check.mjs): six questions, then the top leaks on screen. */
import { useEffect, useRef } from 'react';
import { mount } from '@/lib/store-check.mjs';

export default function StoreCheck() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => mount(ref.current), []);
  return <div ref={ref} className="sc" aria-live="polite" />;
}
