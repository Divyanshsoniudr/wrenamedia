import type { Metadata } from 'next';
import Link from 'next/link';
import './styles.css';

export const metadata: Metadata = {
  title: 'Refund and cancellation policy',
  description: 'Refund and cancellation terms for Wrena Media projects, deposits and monthly work.',
  alternates: { canonical: '/refunds' },
};

export default function RefundsPage() {
  return (
    <div className="pg-refunds">
<section className="wrap" style={{ paddingTop: '72px', paddingBottom: '24px' }}>
<div className="legal-head">
<div><h1 className="h h1" style={{ fontSize: 'clamp(40px, 11vw, 64px)', lineHeight: '1.02' }}>Refund and cancellation policy</h1><p className="body" style={{ marginTop: '20px' }}>Last updated 18 December 2026</p></div>
<div className="short"><h2 className="h">The short version</h2><ul><li>The audit is free, so there is nothing to refund.</li><li>Cancel before work starts and your deposit comes back in full.</li><li>Cancel mid-project and you pay only for the work done to that date.</li><li>Bugs in what we built are fixed free for 30 days after release.</li></ul></div>
</div>
<div className="legal">
<nav className="toc" aria-label="On this page"><b>On this page</b><a href="#audit">The free audit</a><a href="#before">Cancelling before work starts</a><a href="#during">Cancelling during a project</a><a href="#after">After release</a><a href="#monthly">Monthly work</a><a href="#third">Other companies' costs</a><a href="#how">How to ask for a refund</a><a href="#law">Disputes</a></nav>
<div><section className="clause" id="audit"><h2 className="h">The free audit</h2><p>The audit costs nothing and carries no obligation, so there is nothing to cancel or refund.</p></section><section className="clause" id="before"><h2 className="h">Cancelling before work starts</h2><p>If you cancel after paying the deposit but before work begins, we refund the full deposit.</p></section><section className="clause" id="during"><h2 className="h">Cancelling during a project</h2><p>If you cancel part-way, we invoice the work completed up to the day you tell us, measured against the milestones in the scope. We refund any part of the deposit that covers unfinished work, and hand over everything finished once it is paid for.</p></section><section className="clause" id="after"><h2 className="h">After release</h2><p>Once work is released to your live store or handed over, final payments are not refundable. If something we built doesn't work as the scope describes, tell us within 30 days of release and we fix it free.</p></section><section className="clause" id="monthly"><h2 className="h">Monthly work</h2><p>Ongoing monthly work can be cancelled at any time with 30 days' notice by email. A month already started is not refunded.</p></section><section className="clause" id="third"><h2 className="h">Other companies' costs</h2><p>Apps, themes, fonts or stock photos bought for your store are billed by those companies and follow their own refund rules. We can't refund them, but we will help you ask.</p></section><section className="clause" id="how"><h2 className="h">How to ask for a refund</h2><p>Email <a href="mailto:divyansh@divyanshsoni.com">divyansh@divyanshsoni.com</a> with your invoice number. We confirm within 3 working days. Approved refunds go back to the original payment method within 7 to 10 working days.</p></section><section className="clause" id="law"><h2 className="h">Disputes</h2><p>Disputes follow the governing law section of our <Link href="/terms">terms of service</Link>.</p></section></div>
</div>
</section>
    </div>
  );
}
