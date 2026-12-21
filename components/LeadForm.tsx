'use client';

/**
 * Audit and contact forms.
 *
 * With NEXT_PUBLIC_WEB3FORMS_KEY set, the form is sent from the visitor's browser
 * to Web3Forms, which emails it to the address the key was created with
 * (Web3Forms' free plan only accepts browser submissions).
 * Without the key, the form posts to /api/lead, which sends through ZeptoMail.
 *
 * Audit forms come in two steps: the store URL first, then email and an optional worry.
 * Answers from the Store check quiz (sessionStorage "wm-quiz") are sent along when present.
 */
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';

const KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
const FALLBACK = 'The form could not be sent. Email divyansh@divyanshsoni.com instead.';

const LABELS: Record<string, string> = {
  name: 'Name',
  email: 'Work email',
  store_url: 'Store URL',
  visitors: 'Monthly visitors',
  need: 'What they need',
  worry: 'Biggest worry',
  message: 'Message',
  quiz: 'Store check answers',
};

const track = (name: string) => (window as Window & { umami?: { track: (n: string) => void } }).umami?.track(name);

type Props = { className?: string; id?: string; children: ReactNode };

export default function LeadForm({ className, id, children }: Props) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const ref = useRef<HTMLFormElement>(null);

  // Two-step audit forms: hide step 2 until the store URL is in; fill in quiz answers if any
  useEffect(() => {
    const form = ref.current;
    if (!form) return;
    if (form.querySelector('[data-fstep="2"]')) form.classList.add('js-steps');
    let quiz = '';
    try { quiz = sessionStorage.getItem('wm-quiz') ?? ''; } catch { /* private mode */ }
    form.querySelectorAll<HTMLInputElement>('input[name="quiz"]').forEach((el) => { if (quiz && !el.value) el.value = quiz; });
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    const form = e.currentTarget;
    // Step 1 of an audit form: keep the URL, then ask for the email
    if (form.classList.contains('js-steps') && !form.classList.contains('is-step2')) {
      e.preventDefault();
      const url = String(new FormData(form).get('store_url') ?? '').trim();
      if (!url) return;
      form.querySelectorAll('[data-echo="store_url"]').forEach((el) => { el.textContent = url.replace(/^https?:\/\//, '').replace(/\/$/, ''); });
      form.classList.add('is-step2');
      form.querySelector<HTMLInputElement>('input[name="email"]')?.focus();
      track('Audit: store URL entered');
      return;
    }
    if (!KEY) return; // no key: let the browser post to /api/lead
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const type = data.get('type') === 'audit' ? 'audit' : 'contact';
    const thanks = type === 'audit' ? '/thank-you-audit' : '/thank-you-contact';

    // Bots fill the hidden field: send them on without emailing
    if (String(data.get('company_website') ?? '').trim()) {
      router.push(thanks);
      return;
    }
    const email = String(data.get('email') ?? '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Enter a valid work email address, then send the form again.');
      return;
    }

    const store = String(data.get('store_url') ?? '').trim();
    const payload: Record<string, string> = {
      access_key: KEY,
      subject: type === 'audit' ? `Free audit request: ${store || email}` : `New enquiry from ${String(data.get('name') ?? '') || email}`,
      from_name: 'Wrena Media website',
      replyto: email,
      'Form': type === 'audit' ? 'Free store audit' : 'Contact',
    };
    for (const [key, label] of Object.entries(LABELS)) {
      const value = String(data.get(key) ?? '').trim();
      if (value && value !== 'Choose one' && value !== 'Choose a range') payload[label] = value;
    }

    setBusy(true);
    setError('');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) throw new Error(json.message || 'send failed');
      // count the lead in analytics (the event only, never what was typed)
      (window as Window & { umami?: { track: (name: string) => void } }).umami?.track(type === 'audit' ? 'Audit requested' : 'Message sent');
      router.push(thanks);
    } catch {
      setError(FALLBACK);
      setBusy(false);
    }
  }

  return (
    <form ref={ref} className={className} id={id} method="post" action="/api/lead" onSubmit={onSubmit} aria-busy={busy}>
      {children}
      <p className="small" role="alert" aria-live="polite" style={{ marginTop: error ? '12px' : 0, color: 'var(--hot)', fontWeight: 600 }}>
        {error}
      </p>
    </form>
  );
}
