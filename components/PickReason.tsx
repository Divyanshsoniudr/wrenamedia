'use client';

/** "Not ready yet? Pick your reason." Tabs and calculator from lib/objections.mjs (no dependencies). */
import { useEffect, useRef, type ReactNode } from 'react';
import { mount } from '@/lib/objections.mjs';

export default function PickReason({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => (ref.current ? mount(ref.current) : undefined), []);
  return <div ref={ref} className={className}>{children}</div>;
}
