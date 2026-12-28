import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import divyanshFace from '@/assets/photos/divyansh-face.jpg';
import LeadForm from '@/components/LeadForm';
import './styles.css';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Tell us about your Shopify store. Replies within 24 hours.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <div className="pg-contact">
<section className="wrap" id="contact">
<div className="ct">
<div>
<h1 className="h h1">Tell us about your store.</h1>
<p className="lede" style={{ marginTop: '32px' }}>Share your store URL and what you need. Divyansh replies within 24 hours, and a first call is a look at your store, not a sales pitch.</p>
<div className="who"><Image src={divyanshFace} className="who__img" alt="" width="400" height="400" /><div><b>Divyansh Soni</b><span>Reads and answers every message himself</span></div></div>
<ul className="ct-list">
<li><svg className="ico" width="32" height="32" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,44H32A12,12,0,0,0,20,56V192a20,20,0,0,0,20,20H216a20,20,0,0,0,20-20V56A12,12,0,0,0,224,44ZM193.15,68,128,127.72,62.85,68ZM44,188V83.28l75.89,69.57a12,12,0,0,0,16.22,0L212,83.28V188Z"></path></svg><div><b>Email</b><span><a href="mailto:divyansh@divyanshsoni.com">divyansh@divyanshsoni.com</a></span></div></li>
<li><svg className="ico" width="32" height="32" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,187a113.4,113.4,0,0,1-20.39-35h40.82a116.94,116.94,0,0,1-10,20.77A108.61,108.61,0,0,1,128,207Zm-26.49-59a135.42,135.42,0,0,1,0-40h53a135.42,135.42,0,0,1,0,40ZM44,128a83.49,83.49,0,0,1,2.43-20H77.25a160.63,160.63,0,0,0,0,40H46.43A83.49,83.49,0,0,1,44,128Zm84-79a113.4,113.4,0,0,1,20.39,35H107.59a116.94,116.94,0,0,1,10-20.77A108.61,108.61,0,0,1,128,49Zm50.73,59h30.82a83.52,83.52,0,0,1,0,40H178.75a160.63,160.63,0,0,0,0-40Zm20.77-24H173.71a140.82,140.82,0,0,0-15.5-34.36A84.51,84.51,0,0,1,199.52,84ZM97.79,49.64A140.82,140.82,0,0,0,82.29,84H56.48A84.51,84.51,0,0,1,97.79,49.64ZM56.48,172H82.29a140.82,140.82,0,0,0,15.5,34.36A84.51,84.51,0,0,1,56.48,172Zm101.73,34.36A140.82,140.82,0,0,0,173.71,172h25.81A84.51,84.51,0,0,1,158.21,206.36Z"></path></svg><div><b>Time zone</b><span>Yours. Work runs by email and shared docs</span></div></li>
<li><svg className="ico" width="32" height="32" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm68-84a12,12,0,0,1-12,12H128a12,12,0,0,1-12-12V72a12,12,0,0,1,24,0v44h44A12,12,0,0,1,196,128Z"></path></svg><div><b>Reply time</b><span>Within 24 hours</span></div></li>
</ul>
<figure className="inbox" style={{ margin: '40px 0 0' }} aria-label="Animation: your message, then a reply the next morning">
<div className="inbox__head"><svg className="ico" width="20" height="20" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,44H32A12,12,0,0,0,20,56V192a20,20,0,0,0,20,20H216a20,20,0,0,0,20-20V56A12,12,0,0,0,224,44ZM193.15,68,128,127.72,62.85,68ZM44,188V83.28l75.89,69.57a12,12,0,0,0,16.22,0L212,83.28V188Z"></path></svg>Inbox</div>
<div className="msg msg--you"><b>You</b><span>Our checkout drops off on mobile. Can you look?</span><time>18:40</time></div>
<div className="msg msg--me"><b>Divyansh, Wrena Media</b><span>Yes. Two fields can go, and shipping should show in the cart. Notes attached.</span><time>09:05</time></div>
</figure>
</div>
<LeadForm className="form">
<input type="hidden" name="type" value="contact" />
<div className="hp" aria-hidden="true"><label htmlFor="contact-hp">Leave this empty</label><input id="contact-hp" name="company_website" tabIndex={-1} autoComplete="off" /></div>
<h2 className="h">Send a message</h2>
<p className="body" style={{ margin: '12px 0 32px' }}>You get a reply within 24 hours at the address you enter.</p>
<label className="field-label" htmlFor="c1">Name</label><input id="c1" name="name" required className="field" autoComplete="name" />
<label className="field-label" htmlFor="c2">Work email</label><input id="c2" name="email" required className="field" type="email" autoComplete="email" placeholder="you@yourstore.com" />
<label className="field-label" htmlFor="c3">Store URL</label><input id="c3" name="store_url" inputMode="url" autoComplete="url" className="field" placeholder="yourstore.com" />
<label className="field-label" htmlFor="c4">What do you need</label>
<select id="c4" name="need" className="field"><option>Choose one</option><option>Conversion audit</option><option>Theme or section work</option><option>Product page or checkout work</option><option>Something else</option></select>
<label className="field-label" htmlFor="c5">Message</label><textarea id="c5" name="message" required className="field"></textarea>
<button className="btn btn--block" type="submit" style={{ marginTop: '8px' }}>Send message</button>
<p className="small" style={{ marginTop: '14px' }}>We use these details only to reply to you. See the <Link href="/privacy">privacy policy</Link>.</p>
</LeadForm>
</div>
</section>
<section className="sec wrap">
<h2 className="h h2">Before you write.</h2>
<div className="cqs"><div className="cq"><h3 className="h">How long does a fix take?</h3><p className="body">Most single fixes are scoped, built and released within a week of agreeing the scope.</p></div><div className="cq"><h3 className="h">Who owns the code?</h3><p className="body">You do, once the invoice is paid. Sections are built inside your theme, so nothing breaks if we stop working together.</p></div><div className="cq"><h3 className="h">Will you sign an NDA?</h3><p className="body">Yes. Send yours with your first message, or ask for ours.</p></div><div className="cq"><h3 className="h">What if a change doesn't help?</h3><p className="body">It gets rolled back. Every release is compared with the version before it, so you see the numbers either way.</p></div></div>
</section>
<section className="sec wrap">
<div className="alt">
<div><h2 className="h" style={{ fontSize: '40px' }}>Want the audit instead?</h2><p className="body" style={{ marginTop: '8px' }}>A written review of your store in 48 hours. No call needed.</p></div>
<Link className="btn btn--ink" href="/free-audit">Get a free audit</Link>
</div>
</section>
    </div>
  );
}
