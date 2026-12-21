'use client';

/** Footer photo whose oval edge burns like a flame, with heat haze in the dust (lib/heat-haze.mjs, plain WebGL). The CSS background is the still fallback. */
import { useEffect, useRef } from 'react';
import { mount } from '@/lib/heat-haze.mjs';

export default function FooterScene() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => (ref.current ? mount(ref.current) : undefined), []);
  return <div ref={ref} className="footer__scene" role="img" aria-label="Horses running through golden dust" data-raw="/brand/footer-horses-raw.jpg" />;
}
