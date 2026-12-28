import type { Metadata } from 'next';
import Link from 'next/link';
import LeadForm from '@/components/LeadForm';
import './styles.css';

export const metadata: Metadata = {
  title: 'Free store audit',
  description: 'Request a free written audit of your Shopify store. Ranked by expected impact, delivered within 48 hours. No call needed.',
  alternates: { canonical: '/free-audit' },
};

export default function FreeAuditPage() {
  return (
    <div className="pg-free-audit">
<section className="wrap" id="free-audit">
<div className="fa">
<div>
<h1 className="h h1">A written audit of your store, in 48 hours.</h1>
<p className="lede" style={{ marginTop: '32px' }}>Eight areas, from tracking and product pages to upsells, checkout and email. Every problem found is ranked by expected impact.</p>
<ul className="facts">
<li><svg className="ico" width="28" height="28" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M176.49,95.51a12,12,0,0,1,0,17l-56,56a12,12,0,0,1-17,0l-24-24a12,12,0,1,1,17-17L112,143l47.51-47.52A12,12,0,0,1,176.49,95.51ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z"></path></svg>Written report, ranked by expected impact</li>
<li><svg className="ico" width="28" height="28" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M176.49,95.51a12,12,0,0,1,0,17l-56,56a12,12,0,0,1-17,0l-24-24a12,12,0,1,1,17-17L112,143l47.51-47.52A12,12,0,0,1,176.49,95.51ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z"></path></svg>Arrives within 48 hours</li>
<li><svg className="ico" width="28" height="28" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M176.49,95.51a12,12,0,0,1,0,17l-56,56a12,12,0,0,1-17,0l-24-24a12,12,0,1,1,17-17L112,143l47.51-47.52A12,12,0,0,1,176.49,95.51ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z"></path></svg>No call needed</li>
</ul>
<div className="proof" aria-label="Recent results">
<span className="proof__head">What audited stores went on to fix</span>
<div className="proof__row">
<div><b>+18%</b><span>add-to-cart<br />Saltwave Skincare</span></div>
<div><b>+12%</b><span>checkout completion<br />Indigo Loom</span></div>
<div><b>+9%</b><span>mobile conversion<br />Northpeak Gear</span></div>
</div>
</div>
</div>
<LeadForm className="panel" id="audit-form">
<input type="hidden" name="type" value="audit" />
<div className="hp" aria-hidden="true"><label htmlFor="audit-hp">Leave this empty</label><input id="audit-hp" name="company_website" tabIndex={-1} autoComplete="off" /></div>
<h2 className="h" style={{ fontSize: '40px' }}>Request the audit</h2>
<p className="body" style={{ margin: '12px 0 28px' }}>Start with your store URL. The written audit arrives within 48 hours, no call needed.</p>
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
</section>
<section className="sec wrap">
<h2 className="h h2">What the audit covers.</h2>
<div className="cover"><div><svg className="ico" width="40" height="40" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M236,208a12,12,0,0,1-12,12H32a12,12,0,0,1-12-12V48a12,12,0,0,1,24,0v99l43.51-43.52a12,12,0,0,1,17,0L128,127l43-43H160a12,12,0,0,1,0-24h40a12,12,0,0,1,12,12v40a12,12,0,0,1-24,0V101l-51.51,51.52a12,12,0,0,1-17,0L96,129,44,181v15H224A12,12,0,0,1,236,208Z"></path></svg><div><h3 className="h h3">Research and tracking</h3><p className="body" style={{ marginTop: '8px' }}>Find where buyers leave before changing anything.</p></div></div><div><svg className="ico" width="40" height="40" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M246.15,133.18,146.83,33.86A19.85,19.85,0,0,0,132.69,28H40A12,12,0,0,0,28,40v92.69a19.85,19.85,0,0,0,5.86,14.14l99.32,99.32a20,20,0,0,0,28.28,0l84.69-84.69A20,20,0,0,0,246.15,133.18Zm-98.83,93.17L52,131V52h79l95.32,95.32ZM104,88A16,16,0,1,1,88,72,16,16,0,0,1,104,88Z"></path></svg><div><h3 className="h h3">Product pages</h3><p className="body" style={{ marginTop: '8px' }}>The page where the sale happens.</p></div></div><div><svg className="ico" width="40" height="40" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M233.21,56.31A12,12,0,0,0,224,52H66L60.53,21.85A12,12,0,0,0,48.73,12H24a12,12,0,0,0,0,24H38.71L63.62,173a28,28,0,0,0,4.07,10.21A32,32,0,1,0,123,196h34a32,32,0,1,0,31-24H91.17a4,4,0,0,1-3.93-3.28L84.92,156H196.1a28,28,0,0,0,27.55-23l12.16-66.86A12,12,0,0,0,233.21,56.31ZM100,204a8,8,0,1,1-8-8A8,8,0,0,1,100,204Zm88,8a8,8,0,1,1,8-8A8,8,0,0,1,188,212Zm12-83.28A4,4,0,0,1,196.1,132H80.56L70.38,76H209.62Z"></path></svg><div><h3 className="h h3">Order value</h3><p className="body" style={{ marginTop: '8px' }}>More in every basket, without discounting everything.</p></div></div><div><svg className="ico" width="40" height="40" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,44H32A20,20,0,0,0,12,64V192a20,20,0,0,0,20,20H224a20,20,0,0,0,20-20V64A20,20,0,0,0,224,44Zm-4,24V88H36V68ZM36,188V112H220v76Zm172-24a12,12,0,0,1-12,12H164a12,12,0,0,1,0-24h32A12,12,0,0,1,208,164Zm-68,0a12,12,0,0,1-12,12H116a12,12,0,0,1,0-24h12A12,12,0,0,1,140,164Z"></path></svg><div><h3 className="h h3">Cart and checkout</h3><p className="body" style={{ marginTop: '8px' }}>Nothing between the decision and the payment.</p></div></div><div><svg className="ico" width="40" height="40" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M228.75,100.05c-3.52-3.67-7.15-7.46-8.34-10.33-1.06-2.56-1.14-7.83-1.21-12.47-.15-10-.34-22.44-9.18-31.27s-21.27-9-31.27-9.18c-4.64-.07-9.91-.15-12.47-1.21-2.87-1.19-6.66-4.82-10.33-8.34C148.87,20.46,140.05,12,128,12s-20.87,8.46-27.95,15.25c-3.67,3.52-7.46,7.15-10.33,8.34-2.56,1.06-7.83,1.14-12.47,1.21C67.25,37,54.81,37.14,46,46S37,67.25,36.8,77.25c-.07,4.64-.15,9.91-1.21,12.47-1.19,2.87-4.82,6.66-8.34,10.33C20.46,107.13,12,116,12,128S20.46,148.87,27.25,156c3.52,3.67,7.15,7.46,8.34,10.33,1.06,2.56,1.14,7.83,1.21,12.47.15,10,.34,22.44,9.18,31.27s21.27,9,31.27,9.18c4.64.07,9.91.15,12.47,1.21,2.87,1.19,6.66,4.82,10.33,8.34C107.13,235.54,116,244,128,244s20.87-8.46,27.95-15.25c3.67-3.52,7.46-7.15,10.33-8.34,2.56-1.06,7.83-1.14,12.47-1.21,10-.15,22.44-.34,31.27-9.18s9-21.27,9.18-31.27c.07-4.64.15-9.91,1.21-12.47,1.19-2.87,4.82-6.66,8.34-10.33C235.54,148.87,244,140.05,244,128S235.54,107.13,228.75,100.05Zm-17.32,39.29c-4.82,5-10.28,10.72-13.19,17.76-2.82,6.8-2.93,14.16-3,21.29-.08,5.36-.19,12.71-2.15,14.66s-9.3,2.07-14.66,2.15c-7.13.11-14.49.22-21.29,3-7,2.91-12.73,8.37-17.76,13.19C135.78,214.84,130.4,220,128,220s-7.78-5.16-11.34-8.57c-5-4.82-10.72-10.28-17.76-13.19-6.8-2.82-14.16-2.93-21.29-3-5.36-.08-12.71-.19-14.66-2.15s-2.07-9.3-2.15-14.66c-.11-7.13-.22-14.49-3-21.29-2.91-7-8.37-12.73-13.19-17.76C41.16,135.78,36,130.4,36,128s5.16-7.78,8.57-11.34c4.82-5,10.28-10.72,13.19-17.76,2.82-6.8,2.93-14.16,3-21.29C60.88,72.25,61,64.9,63,63s9.3-2.07,14.66-2.15c7.13-.11,14.49-.22,21.29-3,7-2.91,12.73-8.37,17.76-13.19C120.22,41.16,125.6,36,128,36s7.78,5.16,11.34,8.57c5,4.82,10.72,10.28,17.76,13.19,6.8,2.82,14.16,2.93,21.29,3,5.36.08,12.71.19,14.66,2.15s2.07,9.3,2.15,14.66c.11,7.13.22,14.49,3,21.29,2.91,7,8.37,12.73,13.19,17.76,3.41,3.56,8.57,8.94,8.57,11.34S214.84,135.78,211.43,139.34ZM176.49,95.51a12,12,0,0,1,0,17l-56,56a12,12,0,0,1-17,0l-24-24a12,12,0,1,1,17-17L112,143l47.51-47.52A12,12,0,0,1,176.49,95.51Z"></path></svg><div><h3 className="h h3">Trust and proof</h3><p className="body" style={{ marginTop: '8px' }}>Answers to the doubts that stop a first order.</p></div></div><div><svg className="ico" width="40" height="40" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216,20H72A44.05,44.05,0,0,0,28,64v72a28,28,0,0,0,28,28H95.64L92,207c0,.33,0,.67,0,1a36,36,0,0,0,72,0c0-.33,0-.67,0-1l-3.6-43H200a28,28,0,0,0,28-28V32A12,12,0,0,0,216,20ZM72,44h88V68a12,12,0,0,0,24,0V44h20V96H52V64A20,20,0,0,1,72,44Zm128,96H156a20,20,0,0,0-19.85,22.4l3.84,46a12,12,0,0,1-24,0l3.84-46A20,20,0,0,0,100,140H56a4,4,0,0,1-4-4V120H204v16A4,4,0,0,1,200,140Z"></path></svg><div><h3 className="h h3">Premium look</h3><p className="body" style={{ marginTop: '8px' }}>A store that looks worth the price.</p></div></div><div><svg className="ico" width="40" height="40" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,44H32A12,12,0,0,0,20,56V192a20,20,0,0,0,20,20H216a20,20,0,0,0,20-20V56A12,12,0,0,0,224,44ZM193.15,68,128,127.72,62.85,68ZM44,188V83.28l75.89,69.57a12,12,0,0,0,16.22,0L212,83.28V188Z"></path></svg><div><h3 className="h h3">Email and retention</h3><p className="body" style={{ marginTop: '8px' }}>The second order, and the third.</p></div></div><div><svg className="ico" width="40" height="40" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M219.71,117.38a12,12,0,0,0-7.25-8.52L161.28,88.39l10.59-70.61a12,12,0,0,0-20.64-10l-112,120a12,12,0,0,0,4.31,19.33l51.18,20.47L84.13,238.22a12,12,0,0,0,20.64,10l112-120A12,12,0,0,0,219.71,117.38ZM113.6,203.55l6.27-41.77a12,12,0,0,0-7.41-12.92L68.74,131.37,142.4,52.45l-6.27,41.77a12,12,0,0,0,7.41,12.92l43.72,17.49Z"></path></svg><div><h3 className="h h3">Speed and merchandising</h3><p className="body" style={{ marginTop: '8px' }}>Fast pages, and the right products in front.</p></div></div></div>
</section>
<section className="sec wrap">
<div className="rep-wrap">
<div>
<h2 className="h h2">What arrives in your inbox.</h2>
<p className="lede" style={{ marginTop: '24px' }}>A written report. Each stop is listed with the fix and its expected impact, highest first.</p>
</div>
<figure className="report" style={{ margin: '0' }} aria-label="Example of the audit report format">
<div className="report__head">Store audit: yourstore.com</div>
<div className="report__row"><span className="report__stop">Product page</span><span className="report__fix">Buy button sits below the fold on mobile</span><span className="impact impact--high">High</span></div><div className="report__row"><span className="report__stop">Checkout</span><span className="report__fix">Shipping cost shown only at the last step</span><span className="impact impact--high">High</span></div><div className="report__row"><span className="report__stop">Collections</span><span className="report__fix">No sort by price on the main collection</span><span className="impact impact--med">Medium</span></div><div className="report__row"><span className="report__stop">Mobile</span><span className="report__fix">Review section slow to load on a phone</span><span className="impact impact--med">Medium</span></div><div className="report__row"><span className="report__stop">Theme</span><span className="report__fix">Footer links hard to find</span><span className="impact impact--low">Low</span></div>
<div className="report__note">Format of the report. Yours lists the stops found on your store.</div>
</figure>
</div>
</section>
    </div>
  );
}
