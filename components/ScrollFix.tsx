'use client';

/** Turns "Watch one fix" into a pinned scroll story (lib/scroll-fix.mjs). Renders nothing visible. */
import { useEffect, useRef } from 'react';
import { mount } from '@/lib/scroll-fix.mjs';

export default function ScrollFix() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => mount(ref.current?.closest('.demo') ?? null), []);
  return <span ref={ref} hidden />;
}
