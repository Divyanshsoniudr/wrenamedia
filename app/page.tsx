import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import divyanshPortrait from '@/assets/photos/divyansh.jpg';
import phoneShopper from '@/assets/photos/phone.jpg';
import divyanshFace from '@/assets/photos/divyansh-face.jpg';
import creamJar from '@/assets/photos/creamjar.jpg';
import flatlay from '@/assets/photos/flatlay.jpg';
import serumBottle from '@/assets/photos/skincare.jpg';
import Closing from '@/components/Closing';
import PickReason from '@/components/PickReason';
import OrderFlow from '@/components/OrderFlow';
import LeadForm from '@/components/LeadForm';
import './styles.css';

export const metadata: Metadata = {
  title: { absolute: 'Wrena Media: Shopify conversion work' },
  description: 'Wrena Media finds where buyers leave your Shopify product pages and checkout, fixes one stop at a time, and measures each release. Free written audit in 48 hours.',
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <div className="pg-home">
{/* 1. Hero */}
<section className="wrap" style={{ paddingTop: '0' }}>
<div className="hero">
<div>
<p className="spartner spartner--hero"><svg className="spartner__logo" role="img" aria-label="Shopify" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 304.2 86.75"><path d="M105.18 48.2c-2.62-1.42-4-2.61-4-4.26 0-2.09 1.86-3.43 4.78-3.43a17.13 17.13 0 016.42 1.42l2.39-7.32s-2.2-1.72-8.66-1.72c-9 0-15.24 5.15-15.24 12.4 0 4.11 2.91 7.25 6.79 9.49 3.14 1.79 4.26 3.06 4.26 4.93s-1.57 3.51-4.48 3.51A20.09 20.09 0 0189 61l-2.54 7.3a19.42 19.42 0 0010.16 2.54c9.26 0 15.91-4.56 15.91-12.78.04-4.4-3.32-7.54-7.35-9.86zm36.9-15.39c-4.56 0-8.14 2.17-10.91 5.46l-.15-.08 4-20.69h-10.35l-10 52.67H125l3.44-18c1.34-6.8 4.86-11 8.14-11 2.32 0 3.22 1.57 3.22 3.81a23.27 23.27 0 01-.45 4.56l-3.89 20.62h10.31l4-21.29a39 39 0 00.74-6.73c.01-5.82-3.05-9.33-8.43-9.33zm31.75 0c-12.4 0-20.62 11.21-20.62 23.69 0 8 4.93 14.41 14.2 14.41 12.17 0 20.39-10.9 20.39-23.68 0-7.39-4.33-14.42-13.97-14.42zM168.75 63c-3.51 0-5-3-5-6.73 0-5.9 3.06-15.54 8.66-15.54 3.66 0 4.86 3.14 4.86 6.2 0 6.35-3.06 16.07-8.52 16.07zm45.42-30.19c-6.95 0-10.9 6.13-10.9 6.13h-.15l.6-5.53h-9.12c-.45 3.74-1.27 9.41-2.09 13.67l-7.17 37.73h10.31l2.84-15.24h.22a12 12 0 006 1.34c12.1 0 20-12.4 20-24.95.07-6.96-2.99-13.15-10.54-13.15zm-9.86 30.33a6.58 6.58 0 01-4.25-1.49l1.71-9.65c1.2-6.42 4.56-10.68 8.15-10.68 3.13 0 4.11 2.91 4.11 5.68 0 6.65-4 16.13-9.72 16.13zM239.5 18a5.88 5.88 0 00-5.9 5.86V24c0 3.06 1.94 5.15 4.86 5.15h.15a5.82 5.82 0 006-5.58v-.42A4.91 4.91 0 00240 18zm-14.42 52.17h10.31l7.03-36.54h-10.39l-6.95 36.54zm43.56-36.61h-7.18l.38-1.72c.6-3.51 2.69-6.65 6.12-6.65a10.49 10.49 0 013.29.53l2-8.07a13.54 13.54 0 00-5.6-.9 15.29 15.29 0 00-10.09 3.44c-3.51 3-5.15 7.32-6 11.65l-.3 1.72h-4.78L245 41.33h4.78l-5.45 28.84h10.31l5.45-28.84h7.1zm24.8.08s-6.44 16.23-9.34 25.1h-.1c-.2-2.86-2.54-25.1-2.54-25.1h-10.88l6.2 33.54a2.25 2.25 0 01-.22 1.72 17.76 17.76 0 01-5.56 6.2 22.34 22.34 0 01-5.87 2.9l2.87 8.75a23.42 23.42 0 0010.09-5.6c4.71-4.41 9-11.21 13.52-20.47l12.63-27zM50.91 9.93l-2.53.78a17 17 0 00-1.21-3c-1.79-3.42-4.42-5.23-7.59-5.23h-.66c-.22 0-.18-.23-.28-.33A6.67 6.67 0 0033.36 0c-4.09.12-8.17 3.08-11.48 8.33a33.4 33.4 0 00-4.6 11.94l-8.06 2.5c-2.37.75-2.45.82-2.76 3.06C6.22 27.61 0 75.63 0 75.63l51.52 8.92V9.85a2.49 2.49 0 00-.61.08zM39 13.63l-8.69 2.7a20.6 20.6 0 014.39-8.52 8.89 8.89 0 013-2.15 19.54 19.54 0 011.3 7.97zm-5.58-10.8a4.25 4.25 0 012.46.64 12.06 12.06 0 00-3.17 2.46 23.76 23.76 0 00-5.38 11.3l-7.14 2.21C21.6 12.93 27.11 3 33.43 2.83zm-8 37.48c.28 4.38 11.81 5.34 12.46 15.6.51 8.08-4.29 13.61-11.19 14a16.76 16.76 0 01-12.86-4.37l1.76-7.47s4.59 3.47 8.27 3.23A3.24 3.24 0 0027 58v-.18c-.33-5.72-9.72-5.38-10.31-14.82-.5-7.91 4.69-15.92 16.15-16.64 4.41-.28 6.67.85 6.67.85l-2.62 9.8a15 15 0 00-6.38-1.11c-5 .36-5.1 3.56-5.05 4.37zm16.27-27.52a22.23 22.23 0 00-1.24-7.45c3.11.59 4.64 4.1 5.28 6.2zm11.55 71.55L74.61 79s-9.2-62.23-9.26-62.65a.82.82 0 00-.74-.69l-6.33-.12s-3.67-3.56-5-4.91z"></path></svg><span>Partner</span></p>
<h1 className="h h1">Your store gets visitors. We find out why they don&apos;t buy.</h1>
<p className="lede" style={{ marginTop: '28px' }}>A free written audit shows where buyers drop off on your product pages, cart and checkout. Then we fix the biggest leak first and show you the numbers before and after.</p>
<div className="hero__actions">
<Link className="link" href="/store-check">Not ready? Take the 1-minute store check</Link>
</div>
<ul className="risk">
<li><svg className="ico" width="22" height="22" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M176.49,95.51a12,12,0,0,1,0,17l-56,56a12,12,0,0,1-17,0l-24-24a12,12,0,1,1,17-17L112,143l47.51-47.52A12,12,0,0,1,176.49,95.51ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z"></path></svg>Free</li><li><svg className="ico" width="22" height="22" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M176.49,95.51a12,12,0,0,1,0,17l-56,56a12,12,0,0,1-17,0l-24-24a12,12,0,1,1,17-17L112,143l47.51-47.52A12,12,0,0,1,176.49,95.51ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z"></path></svg>No call needed</li><li><svg className="ico" width="22" height="22" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M176.49,95.51a12,12,0,0,1,0,17l-56,56a12,12,0,0,1-17,0l-24-24a12,12,0,1,1,17-17L112,143l47.51-47.52A12,12,0,0,1,176.49,95.51ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z"></path></svg>Written report in 48 hours</li>
</ul>
<p className="guarantee"><b>Our promise:</b> if the audit can&apos;t find 3 fixes worth making, we tell you so, and you have lost nothing.</p>
</div>
<LeadForm className="panel" id="audit">
<input type="hidden" name="type" value="audit" />
<div className="hp" aria-hidden="true"><label htmlFor="home-hp">Leave this empty</label><input id="home-hp" name="company_website" tabIndex={-1} autoComplete="off" /></div>
<h2 className="h">Get your free Leak Audit</h2>
<p style={{ fontSize: '19px', lineHeight: '1.5', margin: '16px 0 28px' }}>Send your store URL. Within 48 hours you get the biggest leaks on your store, ranked, each with its fix.</p>
<div className="fstep" data-fstep="1">
<label className="field-label" htmlFor="u1">Store URL</label>
<input id="u1" name="store_url" required inputMode="url" autoComplete="url" className="field" placeholder="yourstore.com" />
<button className="btn btn--ink btn--block fstep__next" type="submit" style={{ marginTop: '8px' }}>Find my lost orders</button>
</div>
<div className="fstep" data-fstep="2">
<p className="fstep__got">Audit for <b data-echo="store_url">your store</b></p>
<label className="field-label" htmlFor="u2">Work email</label>
<input id="u2" name="email" autoComplete="email" className="field" type="email" placeholder="you@yourstore.com" />
<label className="field-label" htmlFor="u4">What worries you most? <span className="opt">Optional</span></label>
<select id="u4" name="worry" className="field"><option>Choose one</option><option>Few visitors buy</option><option>Carts left at checkout</option><option>Orders are too small</option><option>Store looks cheaper than the product</option><option>Not sure</option></select>
<input type="hidden" name="quiz" value="" />
<button className="btn btn--ink btn--block" type="submit" style={{ marginTop: '8px' }}>Send my audit request</button>
</div>
<p className="small" style={{ marginTop: '14px' }}>Used only to send your audit. <Link href="/privacy">Privacy policy</Link></p>
</LeadForm>
</div>
{/* Animated demo: one fix, played on a phone */}
<div className="demo">
<div className="demo__stage">
<div className="demo__copy">
<h2 className="h" style={{ fontSize: '56px', lineHeight: '1.02' }}>Watch one fix.</h2>
<p className="lede" style={{ marginTop: '20px' }}>A leak we find on most stores: on a phone, the buy button sits under a long description, and shoppers leave before they reach it.</p>
<ul className="demo__steps">
<li data-step="0" className="is-on"><svg className="ico" width="28" height="28" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M144,12H112A68.07,68.07,0,0,0,44,80v96a68.07,68.07,0,0,0,68,68h32a68.07,68.07,0,0,0,68-68V80A68.07,68.07,0,0,0,144,12Zm44,164a44.05,44.05,0,0,1-44,44H112a44.05,44.05,0,0,1-44-44V80a44.05,44.05,0,0,1,44-44h32a44.05,44.05,0,0,1,44,44ZM140,93V163l3.51-3.52a12,12,0,0,1,17,17l-24,24a12,12,0,0,1-17,0l-24-24a12,12,0,0,1,17-17L116,163V93l-3.51,3.52a12,12,0,0,1-17-17l24-24a12,12,0,0,1,17,0l24,24a12,12,0,0,1-17,17Z"></path></svg><span>Before: the button sits below the fold.</span></li>
<li data-step="1"><svg className="ico" width="28" height="28" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"></path></svg><span>The fix: button and delivery date move under the price.</span></li>
<li data-step="2"><svg className="ico" width="28" height="28" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M236,208a12,12,0,0,1-12,12H32a12,12,0,0,1-12-12V48a12,12,0,0,1,24,0v99l43.51-43.52a12,12,0,0,1,17,0L128,127l43-43H160a12,12,0,0,1,0-24h40a12,12,0,0,1,12,12v40a12,12,0,0,1-24,0V101l-51.51,51.52a12,12,0,0,1-17,0L96,129,44,181v15H224A12,12,0,0,1,236,208Z"></path></svg><span>After: the buy button shows without scrolling. Then we track the add-to-cart rate.</span></li>
</ul>
</div>
<figure className="phone" aria-label="Animation: the buy button moves above the fold on a phone" style={{ margin: '0' }}>
<div className="phone__screen">
<div className="phone__url">yourstore.com/products/sea-mineral-cleanser</div>
<div className="phone__gal"><Image src={serumBottle} className="phone__img is-on" alt="Sea Mineral Cleanser bottle" /><Image src={creamJar} className="phone__img" alt="Sea Mineral Cleanser, cream texture" /><Image src={flatlay} className="phone__img" alt="Sea Mineral Cleanser with the rest of the range" /><span className="phone__dots"><i className="is-on"></i><i></i><i></i></span></div>
<p className="phone__title">Sea Mineral Cleanser</p>
<p className="phone__price">$24</p>
<div className="phone__desc"><i></i><i></i><i></i><i></i><i></i><i></i></div>
<span className="phone__buy">Add to cart</span>
<span className="phone__ship"><svg className="ico" width="18" height="18" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M255.14,115.54l-14-35A19.89,19.89,0,0,0,222.58,68H196V64a12,12,0,0,0-12-12H32A20,20,0,0,0,12,72V184a20,20,0,0,0,20,20H46.06a36,36,0,0,0,67.88,0h44.12a36,36,0,0,0,67.88,0H236a20,20,0,0,0,20-20V120A21.7,21.7,0,0,0,255.14,115.54ZM196,92h23.88l6.4,16H196ZM80,204a12,12,0,1,1,12-12A12,12,0,0,1,80,204Zm92-41.92A36.32,36.32,0,0,0,158.06,180H113.94a36,36,0,0,0-67.88,0H36V140H172ZM172,116H36V76H172Zm20,88a12,12,0,1,1,12-12A12,12,0,0,1,192,204Zm40-24h-6.06A36.09,36.09,0,0,0,196,156.23V132h36Z"></path></svg>Delivered by Friday</span>
<span className="phone__rev"><span className="phone__stars"><svg className="ico" width="18" height="18" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M243,96a20.33,20.33,0,0,0-17.74-14l-56.59-4.57L146.83,24.62a20.36,20.36,0,0,0-37.66,0L87.35,77.44,30.76,82A20.45,20.45,0,0,0,19.1,117.88l43.18,37.24-13.2,55.7A20.37,20.37,0,0,0,79.57,233L128,203.19,176.43,233a20.39,20.39,0,0,0,30.49-22.15l-13.2-55.7,43.18-37.24A20.43,20.43,0,0,0,243,96ZM172.53,141.7a12,12,0,0,0-3.84,11.86L181.58,208l-47.29-29.08a12,12,0,0,0-12.58,0L74.42,208l12.89-54.4a12,12,0,0,0-3.84-11.86L41.2,105.24l55.4-4.47a12,12,0,0,0,10.13-7.38L128,41.89l21.27,51.5a12,12,0,0,0,10.13,7.38l55.4,4.47Z"></path></svg><svg className="ico" width="18" height="18" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M243,96a20.33,20.33,0,0,0-17.74-14l-56.59-4.57L146.83,24.62a20.36,20.36,0,0,0-37.66,0L87.35,77.44,30.76,82A20.45,20.45,0,0,0,19.1,117.88l43.18,37.24-13.2,55.7A20.37,20.37,0,0,0,79.57,233L128,203.19,176.43,233a20.39,20.39,0,0,0,30.49-22.15l-13.2-55.7,43.18-37.24A20.43,20.43,0,0,0,243,96ZM172.53,141.7a12,12,0,0,0-3.84,11.86L181.58,208l-47.29-29.08a12,12,0,0,0-12.58,0L74.42,208l12.89-54.4a12,12,0,0,0-3.84-11.86L41.2,105.24l55.4-4.47a12,12,0,0,0,10.13-7.38L128,41.89l21.27,51.5a12,12,0,0,0,10.13,7.38l55.4,4.47Z"></path></svg><svg className="ico" width="18" height="18" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M243,96a20.33,20.33,0,0,0-17.74-14l-56.59-4.57L146.83,24.62a20.36,20.36,0,0,0-37.66,0L87.35,77.44,30.76,82A20.45,20.45,0,0,0,19.1,117.88l43.18,37.24-13.2,55.7A20.37,20.37,0,0,0,79.57,233L128,203.19,176.43,233a20.39,20.39,0,0,0,30.49-22.15l-13.2-55.7,43.18-37.24A20.43,20.43,0,0,0,243,96ZM172.53,141.7a12,12,0,0,0-3.84,11.86L181.58,208l-47.29-29.08a12,12,0,0,0-12.58,0L74.42,208l12.89-54.4a12,12,0,0,0-3.84-11.86L41.2,105.24l55.4-4.47a12,12,0,0,0,10.13-7.38L128,41.89l21.27,51.5a12,12,0,0,0,10.13,7.38l55.4,4.47Z"></path></svg><svg className="ico" width="18" height="18" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M243,96a20.33,20.33,0,0,0-17.74-14l-56.59-4.57L146.83,24.62a20.36,20.36,0,0,0-37.66,0L87.35,77.44,30.76,82A20.45,20.45,0,0,0,19.1,117.88l43.18,37.24-13.2,55.7A20.37,20.37,0,0,0,79.57,233L128,203.19,176.43,233a20.39,20.39,0,0,0,30.49-22.15l-13.2-55.7,43.18-37.24A20.43,20.43,0,0,0,243,96ZM172.53,141.7a12,12,0,0,0-3.84,11.86L181.58,208l-47.29-29.08a12,12,0,0,0-12.58,0L74.42,208l12.89-54.4a12,12,0,0,0-3.84-11.86L41.2,105.24l55.4-4.47a12,12,0,0,0,10.13-7.38L128,41.89l21.27,51.5a12,12,0,0,0,10.13,7.38l55.4,4.47Z"></path></svg><svg className="ico" width="18" height="18" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M243,96a20.33,20.33,0,0,0-17.74-14l-56.59-4.57L146.83,24.62a20.36,20.36,0,0,0-37.66,0L87.35,77.44,30.76,82A20.45,20.45,0,0,0,19.1,117.88l43.18,37.24-13.2,55.7A20.37,20.37,0,0,0,79.57,233L128,203.19,176.43,233a20.39,20.39,0,0,0,30.49-22.15l-13.2-55.7,43.18-37.24A20.43,20.43,0,0,0,243,96ZM172.53,141.7a12,12,0,0,0-3.84,11.86L181.58,208l-47.29-29.08a12,12,0,0,0-12.58,0L74.42,208l12.89-54.4a12,12,0,0,0-3.84-11.86L41.2,105.24l55.4-4.47a12,12,0,0,0,10.13-7.38L128,41.89l21.27,51.5a12,12,0,0,0,10.13,7.38l55.4,4.47Z"></path></svg></span>4.8 from 214 reviews</span>
<div className="phone__desc2"><i></i><i></i><i></i></div>
<div className="phone__fold"><span>Fold</span></div>
<span className="phone__tag phone__tag--before">Before</span><span className="phone__tag phone__tag--after">After</span>
</div>
</figure>
</div>
</div>
</section>
{/* Ticker */}
<div className="ticker" aria-hidden="true"><div className="ticker__track"><span><svg className="ico" width="32" height="32" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M233.21,56.31A12,12,0,0,0,224,52H66L60.53,21.85A12,12,0,0,0,48.73,12H24a12,12,0,0,0,0,24H38.71L63.62,173a28,28,0,0,0,4.07,10.21A32,32,0,1,0,123,196h34a32,32,0,1,0,31-24H91.17a4,4,0,0,1-3.93-3.28L84.92,156H196.1a28,28,0,0,0,27.55-23l12.16-66.86A12,12,0,0,0,233.21,56.31ZM100,204a8,8,0,1,1-8-8A8,8,0,0,1,100,204Zm88,8a8,8,0,1,1,8-8A8,8,0,0,1,188,212Zm12-83.28A4,4,0,0,1,196.1,132H80.56L70.38,76H209.62Z"></path></svg>Product pages</span><span><svg className="ico" width="32" height="32" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M68,100A12,12,0,0,1,80,88h96a12,12,0,0,1,0,24H80A12,12,0,0,1,68,100Zm12,52h96a12,12,0,0,0,0-24H80a12,12,0,0,0,0,24ZM236,56V208a12,12,0,0,1-17.37,10.73L192,205.42l-26.63,13.31a12,12,0,0,1-10.74,0L128,205.42l-26.63,13.31a12,12,0,0,1-10.74,0L64,205.42,37.37,218.73A12,12,0,0,1,20,208V56A20,20,0,0,1,40,36H216A20,20,0,0,1,236,56Zm-24,4H44V188.58l14.63-7.31a12,12,0,0,1,10.74,0L96,194.58l26.63-13.31a12,12,0,0,1,10.74,0L160,194.58l26.63-13.31a12,12,0,0,1,10.74,0L212,188.58Z"></path></svg>Checkout</span><span><svg className="ico" width="32" height="32" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M176,12H80A28,28,0,0,0,52,40V216a28,28,0,0,0,28,28h96a28,28,0,0,0,28-28V40A28,28,0,0,0,176,12ZM76,76H180V180H76Zm4-40h96a4,4,0,0,1,4,4V52H76V40A4,4,0,0,1,80,36Zm96,184H80a4,4,0,0,1-4-4V204H180v12A4,4,0,0,1,176,220Z"></path></svg>Mobile speed</span><span><svg className="ico" width="32" height="32" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216,20H72A44.05,44.05,0,0,0,28,64v72a28,28,0,0,0,28,28H95.64L92,207c0,.33,0,.67,0,1a36,36,0,0,0,72,0c0-.33,0-.67,0-1l-3.6-43H200a28,28,0,0,0,28-28V32A12,12,0,0,0,216,20ZM72,44h88V68a12,12,0,0,0,24,0V44h20V96H52V64A20,20,0,0,1,72,44Zm128,96H156a20,20,0,0,0-19.85,22.4l3.84,46a12,12,0,0,1-24,0l3.84-46A20,20,0,0,0,100,140H56a4,4,0,0,1-4-4V120H204v16A4,4,0,0,1,200,140Z"></path></svg>Theme sections</span><span><svg className="ico" width="32" height="32" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M234.29,47.91A20,20,0,0,0,216,36H40A20,20,0,0,0,25.2,69.45l.12.14L92,140.75V216a20,20,0,0,0,31.1,16.64l32-21.33A20,20,0,0,0,164,194.66V140.75l66.67-71.16.12-.14A20,20,0,0,0,234.29,47.91Zm-91,79.89A12,12,0,0,0,140,136v56.52l-24,16V136a12,12,0,0,0-3.25-8.2L49.23,60H206.77Z"></path></svg>Collections</span><span><svg className="ico" width="32" height="32" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M255.14,115.54l-14-35A19.89,19.89,0,0,0,222.58,68H196V64a12,12,0,0,0-12-12H32A20,20,0,0,0,12,72V184a20,20,0,0,0,20,20H46.06a36,36,0,0,0,67.88,0h44.12a36,36,0,0,0,67.88,0H236a20,20,0,0,0,20-20V120A21.7,21.7,0,0,0,255.14,115.54ZM196,92h23.88l6.4,16H196ZM80,204a12,12,0,1,1,12-12A12,12,0,0,1,80,204Zm92-41.92A36.32,36.32,0,0,0,158.06,180H113.94a36,36,0,0,0-67.88,0H36V140H172ZM172,116H36V76H172Zm20,88a12,12,0,1,1,12-12A12,12,0,0,1,192,204Zm40-24h-6.06A36.09,36.09,0,0,0,196,156.23V132h36Z"></path></svg>Delivery promise</span><span><svg className="ico" width="32" height="32" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M233.21,56.31A12,12,0,0,0,224,52H66L60.53,21.85A12,12,0,0,0,48.73,12H24a12,12,0,0,0,0,24H38.71L63.62,173a28,28,0,0,0,4.07,10.21A32,32,0,1,0,123,196h34a32,32,0,1,0,31-24H91.17a4,4,0,0,1-3.93-3.28L84.92,156H196.1a28,28,0,0,0,27.55-23l12.16-66.86A12,12,0,0,0,233.21,56.31ZM100,204a8,8,0,1,1-8-8A8,8,0,0,1,100,204Zm88,8a8,8,0,1,1,8-8A8,8,0,0,1,188,212Zm12-83.28A4,4,0,0,1,196.1,132H80.56L70.38,76H209.62Z"></path></svg>Product pages</span><span><svg className="ico" width="32" height="32" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M68,100A12,12,0,0,1,80,88h96a12,12,0,0,1,0,24H80A12,12,0,0,1,68,100Zm12,52h96a12,12,0,0,0,0-24H80a12,12,0,0,0,0,24ZM236,56V208a12,12,0,0,1-17.37,10.73L192,205.42l-26.63,13.31a12,12,0,0,1-10.74,0L128,205.42l-26.63,13.31a12,12,0,0,1-10.74,0L64,205.42,37.37,218.73A12,12,0,0,1,20,208V56A20,20,0,0,1,40,36H216A20,20,0,0,1,236,56Zm-24,4H44V188.58l14.63-7.31a12,12,0,0,1,10.74,0L96,194.58l26.63-13.31a12,12,0,0,1,10.74,0L160,194.58l26.63-13.31a12,12,0,0,1,10.74,0L212,188.58Z"></path></svg>Checkout</span><span><svg className="ico" width="32" height="32" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M176,12H80A28,28,0,0,0,52,40V216a28,28,0,0,0,28,28h96a28,28,0,0,0,28-28V40A28,28,0,0,0,176,12ZM76,76H180V180H76Zm4-40h96a4,4,0,0,1,4,4V52H76V40A4,4,0,0,1,80,36Zm96,184H80a4,4,0,0,1-4-4V204H180v12A4,4,0,0,1,176,220Z"></path></svg>Mobile speed</span><span><svg className="ico" width="32" height="32" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216,20H72A44.05,44.05,0,0,0,28,64v72a28,28,0,0,0,28,28H95.64L92,207c0,.33,0,.67,0,1a36,36,0,0,0,72,0c0-.33,0-.67,0-1l-3.6-43H200a28,28,0,0,0,28-28V32A12,12,0,0,0,216,20ZM72,44h88V68a12,12,0,0,0,24,0V44h20V96H52V64A20,20,0,0,1,72,44Zm128,96H156a20,20,0,0,0-19.85,22.4l3.84,46a12,12,0,0,1-24,0l3.84-46A20,20,0,0,0,100,140H56a4,4,0,0,1-4-4V120H204v16A4,4,0,0,1,200,140Z"></path></svg>Theme sections</span><span><svg className="ico" width="32" height="32" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M234.29,47.91A20,20,0,0,0,216,36H40A20,20,0,0,0,25.2,69.45l.12.14L92,140.75V216a20,20,0,0,0,31.1,16.64l32-21.33A20,20,0,0,0,164,194.66V140.75l66.67-71.16.12-.14A20,20,0,0,0,234.29,47.91Zm-91,79.89A12,12,0,0,0,140,136v56.52l-24,16V136a12,12,0,0,0-3.25-8.2L49.23,60H206.77Z"></path></svg>Collections</span><span><svg className="ico" width="32" height="32" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M255.14,115.54l-14-35A19.89,19.89,0,0,0,222.58,68H196V64a12,12,0,0,0-12-12H32A20,20,0,0,0,12,72V184a20,20,0,0,0,20,20H46.06a36,36,0,0,0,67.88,0h44.12a36,36,0,0,0,67.88,0H236a20,20,0,0,0,20-20V120A21.7,21.7,0,0,0,255.14,115.54ZM196,92h23.88l6.4,16H196ZM80,204a12,12,0,1,1,12-12A12,12,0,0,1,80,204Zm92-41.92A36.32,36.32,0,0,0,158.06,180H113.94a36,36,0,0,0-67.88,0H36V140H172ZM172,116H36V76H172Zm20,88a12,12,0,1,1,12-12A12,12,0,0,1,192,204Zm40-24h-6.06A36.09,36.09,0,0,0,196,156.23V132h36Z"></path></svg>Delivery promise</span></div></div>
<section className="wrap" style={{ padding: '0' }}>
</section>
{/* Who you work with */}
<section className="sec wrap" id="founder">
<div className="founder">
<figure className="founder__photo"><Image src={divyanshPortrait} alt="Divyansh Soni, founder of Wrena Media" width="960" height="1200" /></figure>
<div className="founder__copy">
<h2 className="h h2">You work with Divyansh.</h2>
<p className="lede" style={{ marginTop: '28px' }}>I&apos;m Divyansh Soni. With my team, I fix Shopify stores: product pages, checkout and custom theme sections.</p>
<p className="body" style={{ marginTop: '16px' }}>There is no account manager between us. I write your audit myself, our team builds the fixes, and I check each one on a real phone before it goes live.</p>
<ul className="founder__facts">
<li><svg className="ico" width="28" height="28" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216.49,79.52l-56-56A12,12,0,0,0,152,20H56A20,20,0,0,0,36,40V216a20,20,0,0,0,20,20H200a20,20,0,0,0,20-20V88A12,12,0,0,0,216.49,79.52ZM160,57l23,23H160ZM60,212V44h76V92a12,12,0,0,0,12,12h48V212Zm112-80a12,12,0,0,1-12,12H96a12,12,0,0,1,0-24h64A12,12,0,0,1,172,132Zm0,40a12,12,0,0,1-12,12H96a12,12,0,0,1,0-24h64A12,12,0,0,1,172,172Z"></path></svg><span>Writes every audit</span></li>
<li><svg className="ico" width="28" height="28" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M71.68,97.22,34.74,128l36.94,30.78a12,12,0,1,1-15.36,18.44l-48-40a12,12,0,0,1,0-18.44l48-40A12,12,0,0,1,71.68,97.22Zm176,21.56-48-40a12,12,0,1,0-15.36,18.44L221.26,128l-36.94,30.78a12,12,0,1,0,15.36,18.44l48-40a12,12,0,0,0,0-18.44ZM164.1,28.72a12,12,0,0,0-15.38,7.18l-64,176a12,12,0,0,0,7.18,15.37A11.79,11.79,0,0,0,96,228a12,12,0,0,0,11.28-7.9l64-176A12,12,0,0,0,164.1,28.72Z"></path></svg><span>Checks every fix before release</span></li>
<li><svg className="ico" width="28" height="28" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,44H32A12,12,0,0,0,20,56V192a20,20,0,0,0,20,20H216a20,20,0,0,0,20-20V56A12,12,0,0,0,224,44ZM193.15,68,128,127.72,62.85,68ZM44,188V83.28l75.89,69.57a12,12,0,0,0,16.22,0L212,83.28V188Z"></path></svg><span>Replies within 24 hours</span></li>
</ul>
<p className="founder__sign"><b>Divyansh Soni</b><span>Founder, Wrena Media</span></p>
<Link className="link" href="/about">More about how I work</Link>
</div>
</div>
</section>
{/* 3. Where orders go missing */}
<section className="sec wrap">
<div className="miss">
<div>
<h2 className="h h2" style={{ fontSize: '72px' }}>Where orders go missing.</h2>
<p className="lede" style={{ marginTop: '24px' }}>Most stores lose buyers before checkout. These are the leaks we check first.</p>
<div className="rows">
<div className="row">
<svg className="ico" width="40" height="40" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M144,12H112A68.07,68.07,0,0,0,44,80v96a68.07,68.07,0,0,0,68,68h32a68.07,68.07,0,0,0,68-68V80A68.07,68.07,0,0,0,144,12Zm44,164a44.05,44.05,0,0,1-44,44H112a44.05,44.05,0,0,1-44-44V80a44.05,44.05,0,0,1,44-44h32a44.05,44.05,0,0,1,44,44ZM140,93V163l3.51-3.52a12,12,0,0,1,17,17l-24,24a12,12,0,0,1-17,0l-24-24a12,12,0,0,1,17-17L116,163V93l-3.51,3.52a12,12,0,0,1-17-17l24-24a12,12,0,0,1,17,0l24,24a12,12,0,0,1-17,17Z"></path></svg>
<div><h3 className="h">Buy button below the fold</h3><p>Shoppers scroll, read and leave before they find how to buy.</p></div>
</div>
<div className="row">
<svg className="ico" width="40" height="40" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216,20H72A44.05,44.05,0,0,0,28,64v72a28,28,0,0,0,28,28H95.64L92,207c0,.33,0,.67,0,1a36,36,0,0,0,72,0c0-.33,0-.67,0-1l-3.6-43H200a28,28,0,0,0,28-28V32A12,12,0,0,0,216,20ZM72,44h88V68a12,12,0,0,0,24,0V44h20V96H52V64A20,20,0,0,1,72,44Zm128,96H156a20,20,0,0,0-19.85,22.4l3.84,46a12,12,0,0,1-24,0l3.84-46A20,20,0,0,0,100,140H56a4,4,0,0,1-4-4V120H204v16A4,4,0,0,1,200,140Z"></path></svg>
<div><h3 className="h">A theme that looks good and sells less</h3><p>Large type and imagery with no clear next step on the product page.</p></div>
</div>
<div className="row">
<svg className="ico" width="40" height="40" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M68,100A12,12,0,0,1,80,88h96a12,12,0,0,1,0,24H80A12,12,0,0,1,68,100Zm12,52h96a12,12,0,0,0,0-24H80a12,12,0,0,0,0,24ZM236,56V208a12,12,0,0,1-17.37,10.73L192,205.42l-26.63,13.31a12,12,0,0,1-10.74,0L128,205.42l-26.63,13.31a12,12,0,0,1-10.74,0L64,205.42,37.37,218.73A12,12,0,0,1,20,208V56A20,20,0,0,1,40,36H216A20,20,0,0,1,236,56Zm-24,4H44V188.58l14.63-7.31a12,12,0,0,1,10.74,0L96,194.58l26.63-13.31a12,12,0,0,1,10.74,0L160,194.58l26.63-13.31a12,12,0,0,1,10.74,0L212,188.58Z"></path></svg>
<div><h3 className="h">Checkout that asks for too much</h3><p>Extra fields and shipping costs shown late end the purchase.</p></div>
</div>
</div>
</div>
<Image src={phoneShopper} className="photo photo--tall" alt="A shopper scrolling a store on a phone" />
</div>
</section>
{/* 3b. Follow 100 visitors */}
<section className="sec wrap" id="flow">
<div className="flow-head">
<h2 className="h h2">Follow 100 visitors.</h2>
<p className="lede">Each figure is one visitor. Watch where people give up in a typical store, then switch to the same crowd after the fixes.</p>
</div>
<OrderFlow className="flow">
<div className="flow__switch" role="group" aria-label="Show the store">
<button type="button" data-run="before" aria-pressed="true">Before the fixes</button>
<button type="button" data-run="after" aria-pressed="false">After the fixes</button>
</div>
<div className="flow__stage">
<canvas role="img" aria-label="Animation: 100 visitors move through a store. Most leave at the product page, fewer at the cart and checkout, and a few place an order."></canvas>
<div className="flow__labels" aria-hidden="true">
<span data-stop="">Product page</span><span data-stop="">Cart</span><span data-stop="">Checkout</span><span data-stop="">Order</span>
</div>
</div>
<div className="flow__foot">
<dl className="flow__stats">
<div><dt>Reached the cart</dt><dd data-stat="">9</dd></div>
<div><dt>Reached checkout</dt><dd data-stat="">4</dd></div>
<div><dt>Ordered</dt><dd data-stat="">2</dd></div>
</dl>
<ul className="flow__key">
<li><i className="k k--y"></i>Shopping</li><li><i className="k k--h"></i>Gave up</li><li><i className="k k--g"></i>Ordered</li>
</ul>
</div>
<p className="caption">An illustration of a typical store, not client data.</p>
</OrderFlow>
</section>
{/* 4. Services */}
<section className="sec wrap" id="services">
<h2 className="h h2" style={{ fontSize: '72px' }}>What we do.</h2>
<p className="lede" style={{ marginTop: '24px' }}>Every engagement starts with a written audit, so the first fixes are the ones that pay back first.</p>
<div className="bento">
<div className="bento__big">
<h3 className="h">Conversion audit</h3>
<p style={{ fontSize: '22px', lineHeight: '1.5', marginTop: '20px' }}>A written review of product, collection and checkout pages, with fixes ranked by expected impact.</p>
<ul>
<li>Product, collection and checkout review</li>
<li>Ranked fix list with expected impact</li>
<li>Written report within 48 hours</li>
</ul>
<a className="btn btn--ink" href="#audit" style={{ alignSelf: 'flex-start' }}>Get a free audit</a>
</div>
<div className="bento__stack">
<div className="bento__card">
<h3 className="h">Store design and theme work</h3>
<p>A basic theme made to look premium, custom sections your team can edit, and speed work.</p>
</div>
<div className="bento__card">
<h3 className="h">Conversion and order value work</h3>
<p>Product pages, upsells, bundles, checkout, reviews and email flows, each tested before release.</p>
</div>
</div>
</div>
</section>
{/* 4b. Scope: the eight areas */}
<section className="sec wrap" id="scope">
<div className="scope-head">
<h2 className="h h2">Everything between a visit and an order.</h2>
<p className="lede">A store rarely has one problem. These are the eight areas the work covers, from tracking and product pages to upsells, checkout and email.</p>
</div>
<div className="areas"><div className="area"><svg className="ico" width="32" height="32" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M236,208a12,12,0,0,1-12,12H32a12,12,0,0,1-12-12V48a12,12,0,0,1,24,0v99l43.51-43.52a12,12,0,0,1,17,0L128,127l43-43H160a12,12,0,0,1,0-24h40a12,12,0,0,1,12,12v40a12,12,0,0,1-24,0V101l-51.51,51.52a12,12,0,0,1-17,0L96,129,44,181v15H224A12,12,0,0,1,236,208Z"></path></svg><h3 className="h">Research and tracking</h3><span className="metric">Moves: Measurement</span><p>Find where buyers leave before changing anything.</p><ul><li>Heatmaps and session recordings</li><li>Funnel and drop-off tracking in GA4</li><li>Clean purchase events for Meta and Google ads</li></ul></div><div className="area"><svg className="ico" width="32" height="32" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M246.15,133.18,146.83,33.86A19.85,19.85,0,0,0,132.69,28H40A12,12,0,0,0,28,40v92.69a19.85,19.85,0,0,0,5.86,14.14l99.32,99.32a20,20,0,0,0,28.28,0l84.69-84.69A20,20,0,0,0,246.15,133.18Zm-98.83,93.17L52,131V52h79l95.32,95.32ZM104,88A16,16,0,1,1,88,72,16,16,0,0,1,104,88Z"></path></svg><h3 className="h">Product pages</h3><span className="metric">Moves: Conversion rate</span><p>The page where the sale happens.</p><ul><li>Buy button and delivery date above the fold</li><li>Gallery, video and zoom that work on phones</li><li>Variant pickers nobody gets wrong</li></ul></div><div className="area"><svg className="ico" width="32" height="32" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M233.21,56.31A12,12,0,0,0,224,52H66L60.53,21.85A12,12,0,0,0,48.73,12H24a12,12,0,0,0,0,24H38.71L63.62,173a28,28,0,0,0,4.07,10.21A32,32,0,1,0,123,196h34a32,32,0,1,0,31-24H91.17a4,4,0,0,1-3.93-3.28L84.92,156H196.1a28,28,0,0,0,27.55-23l12.16-66.86A12,12,0,0,0,233.21,56.31ZM100,204a8,8,0,1,1-8-8A8,8,0,0,1,100,204Zm88,8a8,8,0,1,1,8-8A8,8,0,0,1,188,212Zm12-83.28A4,4,0,0,1,196.1,132H80.56L70.38,76H209.62Z"></path></svg><h3 className="h">Order value</h3><span className="metric">Moves: Order value</span><p>More in every basket, without discounting everything.</p><ul><li>Upsells and cross-sells in the cart</li><li>Downsells when the main offer is too much</li><li>Bundles and build-your-own sets</li></ul></div><div className="area"><svg className="ico" width="32" height="32" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,44H32A20,20,0,0,0,12,64V192a20,20,0,0,0,20,20H224a20,20,0,0,0,20-20V64A20,20,0,0,0,224,44Zm-4,24V88H36V68ZM36,188V112H220v76Zm172-24a12,12,0,0,1-12,12H164a12,12,0,0,1,0-24h32A12,12,0,0,1,208,164Zm-68,0a12,12,0,0,1-12,12H116a12,12,0,0,1,0-24h12A12,12,0,0,1,140,164Z"></path></svg><h3 className="h">Cart and checkout</h3><span className="metric">Moves: Checkout completion</span><p>Nothing between the decision and the payment.</p><ul><li>A cart drawer that sells, not just lists</li><li>Fewer checkout fields</li><li>Express pay: Shop Pay, Apple Pay, Google Pay, PayPal</li></ul></div><div className="area"><svg className="ico" width="32" height="32" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M228.75,100.05c-3.52-3.67-7.15-7.46-8.34-10.33-1.06-2.56-1.14-7.83-1.21-12.47-.15-10-.34-22.44-9.18-31.27s-21.27-9-31.27-9.18c-4.64-.07-9.91-.15-12.47-1.21-2.87-1.19-6.66-4.82-10.33-8.34C148.87,20.46,140.05,12,128,12s-20.87,8.46-27.95,15.25c-3.67,3.52-7.46,7.15-10.33,8.34-2.56,1.06-7.83,1.14-12.47,1.21C67.25,37,54.81,37.14,46,46S37,67.25,36.8,77.25c-.07,4.64-.15,9.91-1.21,12.47-1.19,2.87-4.82,6.66-8.34,10.33C20.46,107.13,12,116,12,128S20.46,148.87,27.25,156c3.52,3.67,7.15,7.46,8.34,10.33,1.06,2.56,1.14,7.83,1.21,12.47.15,10,.34,22.44,9.18,31.27s21.27,9,31.27,9.18c4.64.07,9.91.15,12.47,1.21,2.87,1.19,6.66,4.82,10.33,8.34C107.13,235.54,116,244,128,244s20.87-8.46,27.95-15.25c3.67-3.52,7.46-7.15,10.33-8.34,2.56-1.06,7.83-1.14,12.47-1.21,10-.15,22.44-.34,31.27-9.18s9-21.27,9.18-31.27c.07-4.64.15-9.91,1.21-12.47,1.19-2.87,4.82-6.66,8.34-10.33C235.54,148.87,244,140.05,244,128S235.54,107.13,228.75,100.05Zm-17.32,39.29c-4.82,5-10.28,10.72-13.19,17.76-2.82,6.8-2.93,14.16-3,21.29-.08,5.36-.19,12.71-2.15,14.66s-9.3,2.07-14.66,2.15c-7.13.11-14.49.22-21.29,3-7,2.91-12.73,8.37-17.76,13.19C135.78,214.84,130.4,220,128,220s-7.78-5.16-11.34-8.57c-5-4.82-10.72-10.28-17.76-13.19-6.8-2.82-14.16-2.93-21.29-3-5.36-.08-12.71-.19-14.66-2.15s-2.07-9.3-2.15-14.66c-.11-7.13-.22-14.49-3-21.29-2.91-7-8.37-12.73-13.19-17.76C41.16,135.78,36,130.4,36,128s5.16-7.78,8.57-11.34c4.82-5,10.28-10.72,13.19-17.76,2.82-6.8,2.93-14.16,3-21.29C60.88,72.25,61,64.9,63,63s9.3-2.07,14.66-2.15c7.13-.11,14.49-.22,21.29-3,7-2.91,12.73-8.37,17.76-13.19C120.22,41.16,125.6,36,128,36s7.78,5.16,11.34,8.57c5,4.82,10.72,10.28,17.76,13.19,6.8,2.82,14.16,2.93,21.29,3,5.36.08,12.71.19,14.66,2.15s2.07,9.3,2.15,14.66c.11,7.13.22,14.49,3,21.29,2.91,7,8.37,12.73,13.19,17.76,3.41,3.56,8.57,8.94,8.57,11.34S214.84,135.78,211.43,139.34ZM176.49,95.51a12,12,0,0,1,0,17l-56,56a12,12,0,0,1-17,0l-24-24a12,12,0,1,1,17-17L112,143l47.51-47.52A12,12,0,0,1,176.49,95.51Z"></path></svg><h3 className="h">Trust and proof</h3><span className="metric">Moves: Conversion rate</span><p>Answers to the doubts that stop a first order.</p><ul><li>Reviews with photos on product pages</li><li>Google reviews shown on the store</li><li>Customer photos and video</li></ul></div><div className="area"><svg className="ico" width="32" height="32" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216,20H72A44.05,44.05,0,0,0,28,64v72a28,28,0,0,0,28,28H95.64L92,207c0,.33,0,.67,0,1a36,36,0,0,0,72,0c0-.33,0-.67,0-1l-3.6-43H200a28,28,0,0,0,28-28V32A12,12,0,0,0,216,20ZM72,44h88V68a12,12,0,0,0,24,0V44h20V96H52V64A20,20,0,0,1,72,44Zm128,96H156a20,20,0,0,0-19.85,22.4l3.84,46a12,12,0,0,1-24,0l3.84-46A20,20,0,0,0,100,140H56a4,4,0,0,1-4-4V120H204v16A4,4,0,0,1,200,140Z"></path></svg><h3 className="h">Premium look</h3><span className="metric">Moves: Conversion rate</span><p>A store that looks worth the price.</p><ul><li>A basic theme made to feel premium</li><li>Consistent type, colour and spacing</li><li>Layouts built around your product photos</li></ul></div><div className="area"><svg className="ico" width="32" height="32" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,44H32A12,12,0,0,0,20,56V192a20,20,0,0,0,20,20H216a20,20,0,0,0,20-20V56A12,12,0,0,0,224,44ZM193.15,68,128,127.72,62.85,68ZM44,188V83.28l75.89,69.57a12,12,0,0,0,16.22,0L212,83.28V188Z"></path></svg><h3 className="h">Email and retention</h3><span className="metric">Moves: Repeat orders</span><p>The second order, and the third.</p><ul><li>Sending domain set up properly: SPF, DKIM, DMARC</li><li>Welcome series</li><li>Browse and cart abandonment flows</li></ul></div><div className="area"><svg className="ico" width="32" height="32" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M219.71,117.38a12,12,0,0,0-7.25-8.52L161.28,88.39l10.59-70.61a12,12,0,0,0-20.64-10l-112,120a12,12,0,0,0,4.31,19.33l51.18,20.47L84.13,238.22a12,12,0,0,0,20.64,10l112-120A12,12,0,0,0,219.71,117.38ZM113.6,203.55l6.27-41.77a12,12,0,0,0-7.41-12.92L68.74,131.37,142.4,52.45l-6.27,41.77a12,12,0,0,0,7.41,12.92l43.72,17.49Z"></path></svg><h3 className="h">Speed and merchandising</h3><span className="metric">Moves: Conversion rate</span><p>Fast pages, and the right products in front.</p><ul><li>Core Web Vitals and mobile speed</li><li>App clean-up and bloat removal</li><li>Search, filters and sorting</li></ul></div></div>
<Link className="link" href="/services" style={{ marginTop: '40px' }}>See the full list</Link>
</section>
{/* 5. Process */}
<section className="sec wrap" id="process">
<h2 className="h h2" style={{ fontSize: '72px' }}>How a project runs.</h2>
<p className="lede" style={{ marginTop: '24px' }}>The scope is agreed before any build starts. Each release is measured against the one before.</p>
<div className="timeline">
<div><span className="timeline__dot" style={{ background: 'var(--yellow)' }}></span><h3 className="h">Audit</h3><span className="time">Written review within 48 hours</span><p>You send your URL. We return the ranked list of stops.</p></div>
<div><span className="timeline__dot" style={{ background: 'var(--hot)' }}></span><h3 className="h">Priorities</h3><span className="time">Scope agreed before build</span><p>We agree the top fixes and a fixed scope before work starts.</p></div>
<div><span className="timeline__dot" style={{ background: 'var(--green)' }}></span><h3 className="h">Release</h3><span className="time">Tested on mobile first</span><p>Each change is tested on mobile, then compared with the previous version.</p></div>
</div>
</section>
{/* 6. Recent work: what changed in each store */}
<section className="sec wrap" id="recent">
<div className="figure-row">
<h2 className="h h2" style={{ fontSize: '72px' }}>Be one of our first five stores.</h2>
<p className="lede">We are a new studio, so we would rather earn proof than invent it. The first five stores we work with get founding terms.</p>
</div>
<div className="table">
<div className="table__row"><span className="h">Price</span><p><b>Founding-client pricing.</b> A lower price on your first project, agreed in writing before work starts.</p><span className="table__delta">5 spots</span></div>
<div className="table__row"><span className="h">Guarantee</span><p><b>Fix, or the next one is free.</b> We agree the number a fix should move. If it does not move, your next fix costs nothing.</p><span className="table__delta">Free</span></div>
<div className="table__row"><span className="h">Proof</span><p><b>Your numbers, shared only with your OK.</b> In return, we publish your before-and-after as a case study, and you approve every word first.</p><span className="table__delta">You approve</span></div>
</div>
<p className="caption">Founding terms close once five stores have signed. <Link href="/work">See our store teardowns</Link></p>
</section>
{/* 7. Statement and one fix, shown */}
<section className="sec wrap">
<div className="case">
<div className="case__quote">
<blockquote>Every change is tested on mobile before it goes live, and nothing ships without a before-and-after number.</blockquote>
<Link className="link" href="/work" style={{ marginTop: '40px' }}>See our store teardowns</Link>
</div>
<div className="case__card">
<p className="h" style={{ fontSize: '28px' }}>What a checkout fix looks like</p>
<p style={{ fontSize: '19px', lineHeight: '1.5', marginTop: '16px' }}>A checkout leak we see a lot: a company name field and a second phone number. Both can go, and the shipping cost moves into the cart.</p>
<div className="mini">
<span className="mini__row mini__row--gone">Company name</span>
<span className="mini__row">Email</span>
<span className="mini__row">Address</span>
<span className="mini__row mini__row--gone">Phone (again)</span>
<span className="mini__row">Pay $38</span>
</div>
</div>
</div>
</section>
{/* 7b. Objections: pick your reason */}
<section className="sec wrap" id="reasons">
<div className="why-head">
<h2 className="h h2">Not ready yet? What&apos;s stopping you?</h2>
<p className="lede">Most store owners have one. Each answer is short, and none of them ends in a sales call.</p>
</div>
<PickReason className="why">
<div className="why__tabs" role="tablist" aria-label="Reasons not to start yet"><button type="button" role="tab" id="tab-need" aria-controls="why-need" aria-selected="true">My store is fine</button><button type="button" role="tab" id="tab-hurry" aria-controls="why-hurry" aria-selected="false" tabIndex={-1}>Not right now</button><button type="button" role="tab" id="tab-money" aria-controls="why-money" aria-selected="false" tabIndex={-1}>No budget for this</button><button type="button" role="tab" id="tab-trust" aria-controls="why-trust" aria-selected="false" tabIndex={-1}>Why should I trust you?</button><button type="button" role="tab" id="tab-desire" aria-controls="why-desire" aria-selected="false" tabIndex={-1}>Will it work for my store?</button></div>
<div className="why__panel" role="tabpanel" id="why-need" aria-labelledby="tab-need">
<h3 className="h">Check it in 20 seconds.</h3>
<div className="calc">
<label>Visitors a month<input data-calc="visitors" type="text" inputMode="numeric" defaultValue="10,000" /></label>
<label>Conversion rate (%)<input data-calc="rate" type="text" inputMode="decimal" defaultValue="1.8" /></label>
<label>Average order ($)<input data-calc="aov" type="text" inputMode="decimal" defaultValue="45" /></label>
</div>
<p className="why__big"><b data-out="leave">9,820</b> of every <span data-out="visitors">10,000</span> visitors leave without buying.</p>
<div className="calc__res">
<p className="calc__fig"><b data-out="rev">$1,350</b><span>in orders missed every month you wait</span></p>
<p className="calc__sub">That is <b data-out="orders">30</b> more orders a month if conversion rose by just 0.3 points.</p>
<div className="calc__act"><a className="btn" href="#audit">Find my lost orders</a><Link className="link" href="/store-check">Or take the 1-minute store check</Link></div>
</div>
<p className="caption">0.3 points is an example, not a promise. The audit tells you what is realistic for your store.</p>
</div>
<div className="why__panel" role="tabpanel" id="why-hurry" aria-labelledby="tab-hurry" hidden>
<h3 className="h">Waiting has a price.</h3>
<p className="why__line">With the numbers from <q>My store is fine</q>, every week of waiting is about <b data-out="week">$311</b> in orders that went to another store.</p>
<div className="wait">
<div><span>1 month</span><b data-out="m1">$1,350</b></div>
<div><span>3 months</span><b data-out="m3">$4,050</b></div>
<div><span>6 months</span><b data-out="m6">$8,100</b></div>
</div>
<p className="why__line">Starting costs one step: send your store URL. The audit arrives in 48 hours, and what you do next is up to you, including nothing.</p>
</div>
<div className="why__panel" role="tabpanel" id="why-money" aria-labelledby="tab-money" hidden>
<h3 className="h">Start at zero.</h3>
<ol className="ladder">
<li><b>The audit</b><span>Free. Your top problems, ranked, in writing.</span></li>
<li><b>One fix</b><span>Not a rebuild. A fixed price you see before anything starts.</span></li>
<li><b>Half to start</b><span>The other half only when the fix is live.</span></li>
<li><b>Stop any time</b><span>After any fix. Cancel before work starts and the deposit comes back in full.</span></li>
</ol>
<Link className="link" href="/refunds">Read the refund policy</Link>
</div>
<div className="why__panel" role="tabpanel" id="why-trust" aria-labelledby="tab-trust" hidden>
<div className="receipt">
<div className="receipt__head"><Image src={divyanshFace} alt="" width="400" height="400" /><div><b>In writing, before you pay</b><span>Divyansh Soni, Wrena Media</span></div></div>
<ul><li><svg className="ico" width="22" height="22" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z"></path></svg><span>You talk to the person who leads the work.</span><Link href="/about">Read it</Link></li><li><svg className="ico" width="22" height="22" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z"></path></svg><span>Fixed scope and price, agreed before work starts.</span><Link href="/terms">Read it</Link></li><li><svg className="ico" width="22" height="22" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z"></path></svg><span>If a fix does not move the number we agreed, the next fix is free.</span><Link href="/terms">Read it</Link></li><li><svg className="ico" width="22" height="22" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z"></path></svg><span>Full refund if you cancel before work starts.</span><Link href="/refunds">Read it</Link></li><li><svg className="ico" width="22" height="22" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z"></path></svg><span>Bugs in what we built fixed free for 30 days.</span><Link href="/refunds">Read it</Link></li><li><svg className="ico" width="22" height="22" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z"></path></svg><span>Every change measured. Anything that hurts sales is rolled back.</span><Link href="/services">Read it</Link></li><li><svg className="ico" width="22" height="22" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z"></path></svg><span>The code is yours once the invoice is paid.</span><Link href="/terms">Read it</Link></li></ul>
<p className="spartner"><svg className="spartner__logo" role="img" aria-label="Shopify" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 304.2 86.75"><path d="M105.18 48.2c-2.62-1.42-4-2.61-4-4.26 0-2.09 1.86-3.43 4.78-3.43a17.13 17.13 0 016.42 1.42l2.39-7.32s-2.2-1.72-8.66-1.72c-9 0-15.24 5.15-15.24 12.4 0 4.11 2.91 7.25 6.79 9.49 3.14 1.79 4.26 3.06 4.26 4.93s-1.57 3.51-4.48 3.51A20.09 20.09 0 0189 61l-2.54 7.3a19.42 19.42 0 0010.16 2.54c9.26 0 15.91-4.56 15.91-12.78.04-4.4-3.32-7.54-7.35-9.86zm36.9-15.39c-4.56 0-8.14 2.17-10.91 5.46l-.15-.08 4-20.69h-10.35l-10 52.67H125l3.44-18c1.34-6.8 4.86-11 8.14-11 2.32 0 3.22 1.57 3.22 3.81a23.27 23.27 0 01-.45 4.56l-3.89 20.62h10.31l4-21.29a39 39 0 00.74-6.73c.01-5.82-3.05-9.33-8.43-9.33zm31.75 0c-12.4 0-20.62 11.21-20.62 23.69 0 8 4.93 14.41 14.2 14.41 12.17 0 20.39-10.9 20.39-23.68 0-7.39-4.33-14.42-13.97-14.42zM168.75 63c-3.51 0-5-3-5-6.73 0-5.9 3.06-15.54 8.66-15.54 3.66 0 4.86 3.14 4.86 6.2 0 6.35-3.06 16.07-8.52 16.07zm45.42-30.19c-6.95 0-10.9 6.13-10.9 6.13h-.15l.6-5.53h-9.12c-.45 3.74-1.27 9.41-2.09 13.67l-7.17 37.73h10.31l2.84-15.24h.22a12 12 0 006 1.34c12.1 0 20-12.4 20-24.95.07-6.96-2.99-13.15-10.54-13.15zm-9.86 30.33a6.58 6.58 0 01-4.25-1.49l1.71-9.65c1.2-6.42 4.56-10.68 8.15-10.68 3.13 0 4.11 2.91 4.11 5.68 0 6.65-4 16.13-9.72 16.13zM239.5 18a5.88 5.88 0 00-5.9 5.86V24c0 3.06 1.94 5.15 4.86 5.15h.15a5.82 5.82 0 006-5.58v-.42A4.91 4.91 0 00240 18zm-14.42 52.17h10.31l7.03-36.54h-10.39l-6.95 36.54zm43.56-36.61h-7.18l.38-1.72c.6-3.51 2.69-6.65 6.12-6.65a10.49 10.49 0 013.29.53l2-8.07a13.54 13.54 0 00-5.6-.9 15.29 15.29 0 00-10.09 3.44c-3.51 3-5.15 7.32-6 11.65l-.3 1.72h-4.78L245 41.33h4.78l-5.45 28.84h10.31l5.45-28.84h7.1zm24.8.08s-6.44 16.23-9.34 25.1h-.1c-.2-2.86-2.54-25.1-2.54-25.1h-10.88l6.2 33.54a2.25 2.25 0 01-.22 1.72 17.76 17.76 0 01-5.56 6.2 22.34 22.34 0 01-5.87 2.9l2.87 8.75a23.42 23.42 0 0010.09-5.6c4.71-4.41 9-11.21 13.52-20.47l12.63-27zM50.91 9.93l-2.53.78a17 17 0 00-1.21-3c-1.79-3.42-4.42-5.23-7.59-5.23h-.66c-.22 0-.18-.23-.28-.33A6.67 6.67 0 0033.36 0c-4.09.12-8.17 3.08-11.48 8.33a33.4 33.4 0 00-4.6 11.94l-8.06 2.5c-2.37.75-2.45.82-2.76 3.06C6.22 27.61 0 75.63 0 75.63l51.52 8.92V9.85a2.49 2.49 0 00-.61.08zM39 13.63l-8.69 2.7a20.6 20.6 0 014.39-8.52 8.89 8.89 0 013-2.15 19.54 19.54 0 011.3 7.97zm-5.58-10.8a4.25 4.25 0 012.46.64 12.06 12.06 0 00-3.17 2.46 23.76 23.76 0 00-5.38 11.3l-7.14 2.21C21.6 12.93 27.11 3 33.43 2.83zm-8 37.48c.28 4.38 11.81 5.34 12.46 15.6.51 8.08-4.29 13.61-11.19 14a16.76 16.76 0 01-12.86-4.37l1.76-7.47s4.59 3.47 8.27 3.23A3.24 3.24 0 0027 58v-.18c-.33-5.72-9.72-5.38-10.31-14.82-.5-7.91 4.69-15.92 16.15-16.64 4.41-.28 6.67.85 6.67.85l-2.62 9.8a15 15 0 00-6.38-1.11c-5 .36-5.1 3.56-5.05 4.37zm16.27-27.52a22.23 22.23 0 00-1.24-7.45c3.11.59 4.64 4.1 5.28 6.2zm11.55 71.55L74.61 79s-9.2-62.23-9.26-62.65a.82.82 0 00-.74-.69l-6.33-.12s-3.67-3.56-5-4.91z"></path></svg><span>Partner</span></p>
</div>
</div>
<div className="why__panel" role="tabpanel" id="why-desire" aria-labelledby="tab-desire" hidden>
<h3 className="h">See your own store, fixed.</h3>
<p className="why__line">The audit is about your pages, not a checklist. This is the shape of one finding:</p>
<article className="finding">
<p className="finding__tag">Stop 1 of 3: product page, on phones</p>
<p className="finding__problem">The buy button sits below the first screen. Most phone visitors never scroll to it.</p>
<p className="finding__fix"><b>Fix</b>Move price, delivery date and the buy button into the first screen.</p>
<p className="finding__impact"><b>Expected impact</b>High</p>
</article>
<a className="link" href="#flow">Watch 100 visitors, before and after</a>
</div>
</PickReason>
</section>
{/* 8. FAQ */}
<section className="sec wrap" id="faq">
<div className="faq-grid">
<div>
<h2 className="h h2" style={{ fontSize: '72px' }}>Questions before you start.</h2>
<p className="lede" style={{ marginTop: '24px' }}>Short answers. Anything else is covered in the written audit.</p>
</div>
<div className="faq">
<details open><summary>What do you need from me?</summary><p>Only your store URL and an email address. The audit works from your public store, so no logins or access are needed.</p></details>
<details><summary>What if the audit finds nothing?</summary><p>Then we say so in writing, and you have lost nothing. We would rather tell you the store is in good shape than sell you work it does not need.</p></details>
<details><summary>Do you need my Shopify login?</summary><p>Not for the audit. Once a fix is agreed, a collaborator account is enough, and you can remove it any time.</p></details>
<details><summary>Will my apps or tracking break?</summary><p>Changes are built on a copy of your theme and checked with your apps and tracking, such as Meta Pixel and Google Analytics, before anything goes live. The live store only changes once you approve.</p></details>
<details><summary>How long does a fix take?</summary><p>Most single fixes go live within a week of approval. The result is measured over the four weeks after.</p></details>
<details><summary>How is the price set?</summary><p>We quote after the audit, once the fixes are ranked. The scope is agreed before any build starts.</p></details>
<details><summary>Will it work with my theme?</summary><p>Yes. Dawn, paid themes and custom themes. Changes are built as Shopify sections your team can edit.</p></details>
<details><summary>How do you know a change worked?</summary><p>We compare each release with the version before it, on the same stop, over the same period.</p></details>
</div>
</div>
</section>

      <Closing title={<>Send your store URL. The written audit arrives in <span>48 hours.</span></>}>No call is needed. The audit names the leaks on your store and ranks them by the orders they cost.</Closing>
    </div>
  );
}
