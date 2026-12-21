import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import divyanshPortrait from '@/assets/photos/divyansh.jpg';
import Closing from '@/components/Closing';
import './styles.css';

export const metadata: Metadata = {
  title: 'About',
  description: 'Wrena Media is Shopify conversion work run by Divyansh Soni, for stores in any time zone.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <div className="pg-about">
<section className="wrap" id="about">
<div className="ab-hero">
<div>
<h1 className="h h1">Shopify conversion work, run by one person.</h1>
<p className="lede" style={{ marginTop: '32px' }}>Divyansh Soni runs Wrena Media. The work covers the parts of a store that decide whether a visit becomes an order.</p>
</div>
<ul className="facts-panel" aria-label="Wrena Media at a glance">
<li><svg className="ico" width="36" height="36" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20ZM79.57,196.57a60,60,0,0,1,96.86,0,83.72,83.72,0,0,1-96.86,0ZM100,120a28,28,0,1,1,28,28A28,28,0,0,1,100,120ZM194,179.94a83.48,83.48,0,0,0-29-23.42,52,52,0,1,0-74,0,83.48,83.48,0,0,0-29,23.42,84,84,0,1,1,131.9,0Z"></path></svg><div><b>Founder</b>Divyansh Soni, who does the work</div></li>
<li><svg className="ico" width="36" height="36" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M236,96a12,12,0,0,0-.44-3.3L221.2,42.51A20.08,20.08,0,0,0,202,28H54A20.08,20.08,0,0,0,34.8,42.51L20.46,92.7A12,12,0,0,0,20,96h0v16a43.94,43.94,0,0,0,16,33.92V216a12,12,0,0,0,12,12H208a12,12,0,0,0,12-12V145.92A43.94,43.94,0,0,0,236,112V96ZM57.05,52H199l9.14,32H47.91Zm91,56v4a20,20,0,0,1-40,0v-4ZM53,128.71A20,20,0,0,1,44,112v-4H84v4a20,20,0,0,1-20,20,19.76,19.76,0,0,1-9.07-2.2A11.54,11.54,0,0,0,53,128.71ZM196,204H60V155.81c1.32.12,2.65.19,4,.19a43.86,43.86,0,0,0,32-13.85,43.89,43.89,0,0,0,64,0A43.86,43.86,0,0,0,192,156c1.35,0,2.68-.07,4-.19Zm16-92a20,20,0,0,1-9,16.71,11.66,11.66,0,0,0-1.88,1.09A20,20,0,0,1,172,112v-4h40Z"></path></svg><div><b>Works on</b>Shopify stores only</div></li>
<li><svg className="ico" width="36" height="36" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216.49,79.52l-56-56A12,12,0,0,0,152,20H56A20,20,0,0,0,36,40V216a20,20,0,0,0,20,20H200a20,20,0,0,0,20-20V88A12,12,0,0,0,216.49,79.52ZM160,57l23,23H160ZM60,212V44h76V92a12,12,0,0,0,12,12h48V212Zm112-80a12,12,0,0,1-12,12H96a12,12,0,0,1,0-24h64A12,12,0,0,1,172,132Zm0,40a12,12,0,0,1-12,12H96a12,12,0,0,1,0-24h64A12,12,0,0,1,172,172Z"></path></svg><div><b>First step</b>Free audit, within 48 hours</div></li>
<li><svg className="ico" width="36" height="36" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M208,28H188V24a12,12,0,0,0-24,0v4H92V24a12,12,0,0,0-24,0v4H48A20,20,0,0,0,28,48V208a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V48A20,20,0,0,0,208,28ZM68,52a12,12,0,0,0,24,0h72a12,12,0,0,0,24,0h16V76H52V52ZM52,204V100H204V204Zm120.49-84.49a12,12,0,0,1,0,17l-48,48a12,12,0,0,1-17,0l-24-24a12,12,0,0,1,17-17L116,159l39.51-39.52A12,12,0,0,1,172.49,119.51Z"></path></svg><div><b>A typical fix</b>Live within a week of approval</div></li>
<li><svg className="ico" width="36" height="36" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,187a113.4,113.4,0,0,1-20.39-35h40.82a116.94,116.94,0,0,1-10,20.77A108.61,108.61,0,0,1,128,207Zm-26.49-59a135.42,135.42,0,0,1,0-40h53a135.42,135.42,0,0,1,0,40ZM44,128a83.49,83.49,0,0,1,2.43-20H77.25a160.63,160.63,0,0,0,0,40H46.43A83.49,83.49,0,0,1,44,128Zm84-79a113.4,113.4,0,0,1,20.39,35H107.59a116.94,116.94,0,0,1,10-20.77A108.61,108.61,0,0,1,128,49Zm50.73,59h30.82a83.52,83.52,0,0,1,0,40H178.75a160.63,160.63,0,0,0,0-40Zm20.77-24H173.71a140.82,140.82,0,0,0-15.5-34.36A84.51,84.51,0,0,1,199.52,84ZM97.79,49.64A140.82,140.82,0,0,0,82.29,84H56.48A84.51,84.51,0,0,1,97.79,49.64ZM56.48,172H82.29a140.82,140.82,0,0,0,15.5,34.36A84.51,84.51,0,0,1,56.48,172Zm101.73,34.36A140.82,140.82,0,0,0,173.71,172h25.81A84.51,84.51,0,0,1,158.21,206.36Z"></path></svg><div><b>Time zone</b>Yours, by email and shared docs</div></li>
<li><svg className="ico" width="36" height="36" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,44H32A12,12,0,0,0,20,56V192a20,20,0,0,0,20,20H216a20,20,0,0,0,20-20V56A12,12,0,0,0,224,44ZM193.15,68,128,127.72,62.85,68ZM44,188V83.28l75.89,69.57a12,12,0,0,0,16.22,0L212,83.28V188Z"></path></svg><div><b>Reply time</b>Within 24 hours</div></li>
</ul>
</div>
</section>
<section className="sec wrap">
<div className="story">
<div className="story__copy">
<h2 className="h h2">Hi, I'm Divyansh.</h2>
<p className="lede" style={{ marginTop: '28px' }}>I build Shopify themes and custom sections for stores, and tools that check websites for accessibility problems.</p>
<p className="body" style={{ marginTop: '20px' }}>Working inside other people's stores, I kept seeing the same thing. Money went into ads and design, then buyers were lost on the product page or at checkout.</p>
<p className="body" style={{ marginTop: '20px' }}>Wrena Media is how I fix that: one stop at a time, measured before and after, and explained in plain words. When you write to Wrena Media, you are writing to me.</p>
<p className="story__sign"><b>Divyansh Soni</b><span>Founder, Wrena Media</span></p>
</div>
<figure className="story__photo"><Image src={divyanshPortrait} alt="Divyansh Soni" width="960" height="1200" /></figure>
</div>
</section>
<section className="sec wrap">
<h2 className="h h2">How does the work run?</h2>
<div className="principles">
<div className="pr"><h3 className="h">Measure before changing</h3><p className="body" style={{ fontSize: '22px' }}>Every change starts from a written audit and a stated baseline.</p></div>
<div className="pr"><h3 className="h">Small releases</h3><p className="body" style={{ fontSize: '22px' }}>Changes ship one at a time, so each result can be read on its own.</p></div>
<div className="pr"><h3 className="h">Plain scope</h3><p className="body" style={{ fontSize: '22px' }}>Scope is agreed in writing. Nothing is added without a written change.</p></div>
</div>
</section>
<section className="sec wrap">
<h2 className="h h2">How long does one fix take?</h2>
<p className="lede" style={{ marginTop: '24px' }}>About a week from audit to live, then four weeks to measure it.</p>
<ol className="wk"><li className="wk__day"><span className="wk__when">Monday</span><svg className="ico" width="32" height="32" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216.49,79.52l-56-56A12,12,0,0,0,152,20H56A20,20,0,0,0,36,40V216a20,20,0,0,0,20,20H200a20,20,0,0,0,20-20V88A12,12,0,0,0,216.49,79.52ZM160,57l23,23H160ZM60,212V44h76V92a12,12,0,0,0,12,12h48V212Zm112-80a12,12,0,0,1-12,12H96a12,12,0,0,1,0-24h64A12,12,0,0,1,172,132Zm0,40a12,12,0,0,1-12,12H96a12,12,0,0,1,0-24h64A12,12,0,0,1,172,172Z"></path></svg><h3 className="h">Audit sent</h3><p>Six stops found, ranked by expected impact.</p></li><li className="wk__day"><span className="wk__when">Tuesday</span><svg className="ico" width="32" height="32" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M228,128a12,12,0,0,1-12,12H128a12,12,0,0,1,0-24h88A12,12,0,0,1,228,128ZM128,76h88a12,12,0,0,0,0-24H128a12,12,0,0,0,0,24Zm88,104H128a12,12,0,0,0,0,24h88a12,12,0,0,0,0-24ZM79.51,39.51,56,63l-7.51-7.52a12,12,0,0,0-17,17l16,16a12,12,0,0,0,17,0l32-32a12,12,0,0,0-17-17Zm0,64L56,127l-7.51-7.52a12,12,0,1,0-17,17l16,16a12,12,0,0,0,17,0l32-32a12,12,0,0,0-17-17Zm0,64L56,191l-7.51-7.52a12,12,0,1,0-17,17l16,16a12,12,0,0,0,17,0l32-32a12,12,0,0,0-17-17Z"></path></svg><h3 className="h">Scope agreed</h3><p>Buy button first. Fixed price, written down.</p></li><li className="wk__day"><span className="wk__when">Thursday</span><svg className="ico" width="32" height="32" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M176,12H80A28,28,0,0,0,52,40V216a28,28,0,0,0,28,28h96a28,28,0,0,0,28-28V40A28,28,0,0,0,176,12ZM76,76H180V180H76Zm4-40h96a4,4,0,0,1,4,4V52H76V40A4,4,0,0,1,80,36Zm96,184H80a4,4,0,0,1-4-4V204H180v12A4,4,0,0,1,176,220Z"></path></svg><h3 className="h">Released</h3><p>Tested on three phones, then switched on.</p></li><li className="wk__day"><span className="wk__when">Four weeks on</span><svg className="ico" width="32" height="32" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M236,208a12,12,0,0,1-12,12H32a12,12,0,0,1-12-12V48a12,12,0,0,1,24,0v99l43.51-43.52a12,12,0,0,1,17,0L128,127l43-43H160a12,12,0,0,1,0-24h40a12,12,0,0,1,12,12v40a12,12,0,0,1-24,0V101l-51.51,51.52a12,12,0,0,1-17,0L96,129,44,181v15H224A12,12,0,0,1,236,208Z"></path></svg><h3 className="h">Measured</h3><p>Compared with the four weeks before release.</p></li></ol>
</section>
      <Closing title={<>Start with the free audit.</>}>Send your store URL. The written audit arrives within 48 hours.</Closing>
    </div>
  );
}
