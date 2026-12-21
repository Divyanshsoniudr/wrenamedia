import type { Metadata } from 'next';
import Link from 'next/link';
import './styles.css';

export const metadata: Metadata = {
  title: 'Message received',
  description: 'Message received.',
  alternates: { canonical: '/thank-you-contact' },
  robots: { index: false },
};

export default function ThankYouContactPage() {
  return (
    <div className="pg-thank-you-contact">
<section className="wrap">
<div className="ty">
<div>
<span className="pop"><svg className="ico" width="80" height="80" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M176.49,95.51a12,12,0,0,1,0,17l-56,56a12,12,0,0,1-17,0l-24-24a12,12,0,1,1,17-17L112,143l47.51-47.52A12,12,0,0,1,176.49,95.51ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z"></path></svg></span>
<h1 className="h h1" style={{ marginTop: '32px' }}>Message received.</h1>
<p className="lede" style={{ marginTop: '24px' }}>We reply within 24 hours at the email address you entered.</p>
<div className="ty-actions"><Link className="btn btn--ink" href="/work">See recent work</Link><Link className="link" href="/services">Read about the services</Link></div>
</div>
<aside className="ty-side">
<h2 className="h" style={{ fontSize: '32px' }}>Want a head start?</h2>
<p className="body" style={{ margin: '12px 0 28px' }}>Request the free audit now. The written review arrives within 48 hours.</p>
<Link className="btn btn--block" href="/free-audit">Get a free audit</Link>
</aside>
</div>
</section>
    </div>
  );
}
