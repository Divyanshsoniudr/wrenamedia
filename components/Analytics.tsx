'use client';

/**
 * Visit counting with Umami (cookieless, no consent banner needed).
 * Off until NEXT_PUBLIC_UMAMI_WEBSITE_ID is set in .env.local (and in the host's settings).
 * Page views are counted by Umami itself. This file adds a few named events from one click
 * listener, so no page markup needs tracking attributes:
 *   CTA: free audit / CTA: contact   clicks on links to those pages (with the page clicked from)
 *   Outbound: email / WhatsApp / LinkedIn
 *   Visitors scene: before / after   the switch in "Follow 100 visitors"
 *   Reason tab: <name>               the "Not ready yet?" tabs
 *   Calculator used                  first edit of the calculator, once per page view
 * Form sends are counted in LeadForm.tsx ("Audit requested", "Message sent").
 */
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const ID = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
type Umami = { track: (name: string, data?: Record<string, string>) => void };
const track = (name: string, data?: Record<string, string>) => (window as Window & { umami?: Umami }).umami?.track(name, data);

export default function Analytics() {
  const path = usePathname();

  // load Umami's script once (it counts page views, including client-side navigation)
  useEffect(() => {
    if (!ID || document.querySelector('script[data-website-id]')) return;
    const sc = document.createElement('script');
    sc.src = 'https://cloud.umami.is/script.js';
    sc.defer = true;
    sc.dataset.websiteId = ID;
    sc.dataset.doNotTrack = 'true';
    document.head.appendChild(sc);
  }, []);

  useEffect(() => {
    if (!ID) return;
    let calc = false;
    const onClick = (e: MouseEvent) => {
      const el = e.target as Element | null;
      const a = el?.closest('a');
      if (a) {
        const href = a.getAttribute('href') ?? '';
        if (href.startsWith('/free-audit')) track('CTA: free audit', { from: path });
        else if (href.startsWith('/contact')) track('CTA: contact', { from: path });
        else if (href.startsWith('mailto:')) track('Outbound: email', { from: path });
        else if (href.includes('wa.me') || href.includes('whatsapp')) track('Outbound: WhatsApp', { from: path });
        else if (href.includes('linkedin.com')) track('Outbound: LinkedIn', { from: path });
        return;
      }
      const run = el?.closest('[data-run]');
      if (run) { track('Visitors scene: ' + run.getAttribute('data-run')); return; }
      const tab = el?.closest('.why [role="tab"]');
      if (tab) track('Reason tab: ' + (tab.textContent ?? '').trim());
    };
    const onInput = (e: Event) => {
      if (!calc && (e.target as Element | null)?.closest('[data-calc]')) { calc = true; track('Calculator used'); }
    };
    document.addEventListener('click', onClick);
    document.addEventListener('input', onInput);
    return () => { document.removeEventListener('click', onClick); document.removeEventListener('input', onInput); };
  }, [path]);

  return null;
}
