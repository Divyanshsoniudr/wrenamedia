/**
 * Receives the audit and contact forms and emails them to you through
 * Zoho ZeptoMail, then sends the visitor to the right thank-you page.
 *
 * Environment variables (see .env.example):
 *   ZEPTOMAIL_TOKEN       Send Mail Token from ZeptoMail, including the "Zoho-enczapikey " prefix
 *   MAIL_FROM             a sender address on a domain verified in ZeptoMail
 *   MAIL_TO               where requests should arrive
 *   ZEPTOMAIL_HOST        optional; defaults to api.zeptomail.com (api.zeptomail.in for an India data-centre account)
 *   TURNSTILE_SECRET_KEY  optional; when set, the Cloudflare Turnstile token is checked
 */
import { NextResponse } from 'next/server';

const FIELD_LABELS: Record<string, string> = {
  name: 'Name',
  email: 'Work email',
  store_url: 'Store URL',
  visitors: 'Monthly visitors',
  need: 'What they need',
  message: 'Message',
};

const FALLBACK = 'The form could not be sent. Email divyansh@divyanshsoni.com instead.';

export async function POST(request: Request) {
  const form = await request.formData();
  const type = form.get('type') === 'audit' ? 'audit' : 'contact';
  const thanks = new URL(type === 'audit' ? '/thank-you-audit' : '/thank-you-contact', request.url);

  // Bots fill the hidden field; send them on without emailing.
  if (String(form.get('company_website') ?? '').trim() !== '') return NextResponse.redirect(thanks, 303);

  const email = String(form.get('email') ?? '').trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return new NextResponse('Enter a valid work email address, then send the form again.', { status: 400 });
  }

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    const check = (await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret: turnstileSecret, response: String(form.get('cf-turnstile-response') ?? '') }),
    }).then((r) => r.json())) as { success: boolean };
    if (!check.success) return new NextResponse('The spam check failed. Reload the page and send the form again.', { status: 400 });
  }

  const { ZEPTOMAIL_TOKEN: token, MAIL_FROM: from, MAIL_TO: to } = process.env;
  if (!token || !from || !to) {
    console.error('Form email is not configured: set ZEPTOMAIL_TOKEN, MAIL_FROM and MAIL_TO.');
    return new NextResponse(FALLBACK, { status: 503 });
  }

  const lines = Object.entries(FIELD_LABELS)
    .map(([key, label]) => [label, String(form.get(key) ?? '').trim()] as const)
    .filter(([, value]) => value !== '')
    .map(([label, value]) => `${label}: ${value}`);

  const subject = type === 'audit'
    ? `Audit request: ${String(form.get('store_url') ?? '').trim() || email}`
    : `Contact form: ${String(form.get('name') ?? '').trim() || email}`;

  const host = process.env.ZEPTOMAIL_HOST ?? 'api.zeptomail.com';
  const res = await fetch(`https://${host}/v1.1/email`, {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json', Authorization: token },
    body: JSON.stringify({
      from: { address: from, name: 'Wrena Media website' },
      to: [{ email_address: { address: to } }],
      reply_to: [{ address: email }],
      subject,
      textbody: lines.join('\n'),
    }),
  });

  if (!res.ok) {
    console.error('ZeptoMail error', res.status, await res.text());
    return new NextResponse(FALLBACK, { status: 502 });
  }
  return NextResponse.redirect(thanks, 303);
}
