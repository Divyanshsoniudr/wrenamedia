import type { Metadata } from 'next';
import Link from 'next/link';
import './styles.css';

export const metadata: Metadata = {
  title: 'Cookie policy',
  description: 'Wrena Media sets no analytics, advertising or tracking cookies. What runs on this site and why.',
  alternates: { canonical: '/cookies' },
};

export default function CookiesPage() {
  return (
    <div className="pg-cookies">
<section className="wrap" style={{ paddingTop: '72px', paddingBottom: '24px' }}>
<div className="legal-head">
<div><h1 className="h h1" style={{ fontSize: 'clamp(40px, 11vw, 64px)', lineHeight: '1.02' }}>Cookie policy</h1><p className="body" style={{ marginTop: '20px' }}>Last updated 18 December 2026</p></div>
<div className="short"><h2 className="h">The short version</h2><ul><li>This site sets no analytics, advertising or tracking cookies.</li><li>That's why there is no cookie banner: there is nothing optional to agree to.</li><li>If that ever changes, we will ask for your consent first.</li></ul></div>
</div>
<div className="legal">
<nav className="toc" aria-label="On this page"><b>On this page</b><a href="#what">What cookies are</a><a href="#use">Cookies this site uses</a><a href="#analytics">Counting visits</a><a href="#forms">Sending a form</a><a href="#links">Links to other sites</a><a href="#future">If this changes</a><a href="#control">Controlling cookies</a><Link href="/contact">Questions</Link></nav>
<div><section className="clause" id="what"><h2 className="h">What cookies are</h2><p>Cookies are small text files a website stores in your browser. Some are needed for a site to work. Others track what you do, for analytics or advertising.</p></section><section className="clause" id="use"><h2 className="h">Cookies this site uses</h2><p>Wrena Media sets no cookies of its own. Our fonts and images are served from our own domain, so no font or image service sees your visit.</p></section><section className="clause" id="analytics"><h2 className="h">Counting visits</h2><p>We count visits with Umami. It sets no cookies and stores nothing in your browser, so it needs no consent banner. It sees the page, the site that sent you, your country, browser and device type, and clicks on our main buttons, without identifying you. If your browser sends a Do Not Track signal, nothing is counted.</p></section><section className="clause" id="forms"><h2 className="h">Sending a form</h2><p>When you send one of our forms, your browser passes what you typed to Web3Forms, which emails it to us. We count that a form was sent, never what it said, and nothing is stored in your browser.</p></section><section className="clause" id="links"><h2 className="h">Links to other sites</h2><p>Links to email, WhatsApp, LinkedIn or Shopify take you to sites with their own cookie policies. Check those sites for details.</p></section><section className="clause" id="future"><h2 className="h">If this changes</h2><p>Before we add any analytics or marketing cookies, we will show a consent banner with “Accept” and “Reject” buttons of equal weight, load nothing optional until you choose, and update this page.</p></section><section className="clause" id="control"><h2 className="h">Controlling cookies</h2><p>You can block or delete cookies in your browser settings at any time. Blocking cookies does not stop this site from working.</p></section><section className="clause" id="contact"><h2 className="h">Questions</h2><p>Email <a href="mailto:divyansh@divyanshsoni.com">divyansh@divyanshsoni.com</a>.</p></section></div>
</div>
</section>
    </div>
  );
}
