import type { Metadata } from 'next';
import Link from 'next/link';
import StoreCheck from '@/components/StoreCheck';
import LeadForm from '@/components/LeadForm';
import './styles.css';

export const metadata: Metadata = {
  title: 'Store check: where is your store losing orders?',
  description: 'Six quick questions about your Shopify store. See your top three leaks straight away, with the usual fix for each. Free, no email needed.',
  alternates: { canonical: '/store-check' },
};

export default function StoreCheckPage() {
  return (
    <div className="pg-store-check">
<section className="wrap">
<div className="scx">
<div className="scx__intro">
<h1 className="h h1">Where is your store losing orders?</h1>
<p className="lede" style={{ marginTop: '24px' }}>Six quick questions. Your top leaks appear on screen straight away, with the usual fix for each. No email needed to see them.</p>
<StoreCheck />
</div>
<div className="scx__side">
<LeadForm className="panel" id="audit-form">
<input type="hidden" name="type" value="audit" />
<div className="hp" aria-hidden="true"><label htmlFor="audit-hp">Leave this empty</label><input id="audit-hp" name="company_website" tabIndex={-1} autoComplete="off" /></div>
<h2 className="h" style={{ fontSize: '40px' }}>Want it checked properly?</h2>
<p className="body" style={{ margin: '12px 0 28px' }}>The free audit checks your actual store and ranks every stop it finds. Your quiz answers are sent with it.</p>
<div className="fstep" data-fstep="1">
<label className="field-label" htmlFor="a2">Store URL</label><input id="a2" name="store_url" required inputMode="url" autoComplete="url" className="field" placeholder="yourstore.com" />
<button className="btn btn--ink btn--block fstep__next" type="submit" style={{ marginTop: '8px' }}>Check my store</button>
</div>
<div className="fstep" data-fstep="2">
<p className="fstep__got">Audit for <b data-echo="store_url">your store</b></p>
<label className="field-label" htmlFor="a1">Work email</label><input id="a1" name="email" autoComplete="email" className="field" type="email" placeholder="you@yourstore.com" />
<label className="field-label" htmlFor="a4">What worries you most? <span className="opt">Optional</span></label>
<select id="a4" name="worry" className="field"><option>Choose one</option><option>Few visitors buy</option><option>Carts left at checkout</option><option>Orders are too small</option><option>Store looks cheaper than the product</option><option>Not sure</option></select>
<input type="hidden" name="quiz" value="" />
<button className="btn btn--ink btn--block" type="submit" style={{ marginTop: '8px' }}>Send my audit request</button>
</div>
<p className="small" style={{ marginTop: '16px' }}>We use your email and store URL only to send the audit. See the <Link href="/privacy">privacy policy</Link>.</p>
</LeadForm>
</div>
</div>
</section>
    </div>
  );
}
