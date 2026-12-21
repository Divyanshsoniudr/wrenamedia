import type { Metadata } from 'next';
import Link from 'next/link';
import './styles.css';

export const metadata: Metadata = {
  title: 'Audit requested',
  description: 'Audit requested.',
  alternates: { canonical: '/thank-you-audit' },
  robots: { index: false },
};

export default function ThankYouAuditPage() {
  return (
    <div className="pg-thank-you-audit">
<section className="wrap" style={{ paddingTop: '96px' }}>
<h1 className="h h1">Audit requested.</h1>
<p className="lede" style={{ marginTop: '24px' }}>The written audit arrives by email within 48 hours.</p>
<div className="track">
<div><span className="track__dot track__dot--done"><svg className="ico" width="22" height="22" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M176.49,95.51a12,12,0,0,1,0,17l-56,56a12,12,0,0,1-17,0l-24-24a12,12,0,1,1,17-17L112,143l47.51-47.52A12,12,0,0,1,176.49,95.51ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z"></path></svg></span><h3 className="h">Request received</h3><p className="body" style={{ marginTop: '6px' }}>Your store URL is in.</p></div>
<div><span className="track__dot"></span><h3 className="h">Review</h3><p className="body" style={{ marginTop: '6px' }}>Each stop on the store is checked, on desktop and on a phone.</p></div>
<div><span className="track__dot" style={{ background: 'var(--yellow)' }}></span><h3 className="h">Report in your inbox</h3><p className="body" style={{ marginTop: '6px' }}>Within 48 hours, ranked by expected impact.</p></div>
</div>
<div className="tips">
<div><svg className="ico" width="36" height="36" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,44H32A12,12,0,0,0,20,56V192a20,20,0,0,0,20,20H216a20,20,0,0,0,20-20V56A12,12,0,0,0,224,44ZM193.15,68,128,127.72,62.85,68ZM44,188V83.28l75.89,69.57a12,12,0,0,0,16.22,0L212,83.28V188Z"></path></svg><div><h2 className="h h3">Check your spam folder</h2><p className="body" style={{ marginTop: '8px' }}>The audit is sent from divyansh@divyanshsoni.com.</p></div></div>
<div><svg className="ico" width="36" height="36" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M236,208a12,12,0,0,1-12,12H32a12,12,0,0,1-12-12V48a12,12,0,0,1,24,0v99l43.51-43.52a12,12,0,0,1,17,0L128,127l43-43H160a12,12,0,0,1,0-24h40a12,12,0,0,1,12,12v40a12,12,0,0,1-24,0V101l-51.51,51.52a12,12,0,0,1-17,0L96,129,44,181v15H224A12,12,0,0,1,236,208Z"></path></svg><div><h2 className="h h3">Have your analytics ready</h2><p className="body" style={{ marginTop: '8px' }}>Two weeks of visitor and order numbers help the review.</p></div></div>
</div>
<Link className="link" href="/work" style={{ marginTop: '24px' }}>See recent work</Link>
</section>
    </div>
  );
}
