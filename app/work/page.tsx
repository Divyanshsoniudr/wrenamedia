import type { Metadata } from 'next';
import Link from 'next/link';
import Closing from '@/components/Closing';
import './styles.css';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Wrena Media is taking on five founding Shopify stores and publishing their real before-and-after results, with their approval.',
  alternates: { canonical: '/work' },
};

export default function WorkPage() {
  return (
    <div className="pg-work">
<section className="wrap" id="work" style={{ paddingTop: '72px' }}>
<h1 className="h h1" style={{ maxWidth: '1100px' }}>Our first case studies start with your store.</h1>
<p className="lede" style={{ marginTop: '32px' }}>Wrena Media is a new studio. Instead of borrowed logos or made-up numbers, we are taking on five founding stores and publishing their real results, with their approval.</p>
</section>
<section className="wrap" style={{ paddingTop: '96px' }}>
<h2 className="h h2">How every result will be reported.</h2>
<div className="report"><div><h3 className="h">Before</h3><p>We record the number the fix should move, such as add-to-cart rate, over the four weeks before release.</p></div><div><h3 className="h">The fix</h3><p>One change, tested on a real phone, released only after you approve it.</p></div><div><h3 className="h">After</h3><p>The same number over the four weeks after release, shown next to the before. Published only if you agree.</p></div></div>
</section>
<section className="wrap" style={{ paddingTop: '96px' }}>
<h2 className="h h2">Founding terms for the first five stores.</h2>
<ul className="terms"><li><b>Founding-client pricing</b><span>A lower price on your first project, agreed in writing before work starts.</span></li><li><b>Fix, or the next one is free</b><span>We agree the number a fix should move. If it does not move, your next fix costs nothing.</span></li><li><b>Your numbers, your call</b><span>We publish your before-and-after only with your OK, and you approve every word first.</span></li></ul>
<Link className="btn" href="/free-audit" style={{ marginTop: '40px' }}>Get your free Leak Audit</Link>
</section>
      <Closing title={<>Want to be one of the five?</>}>The free audit names the leaks on your store and ranks them by the orders they cost.</Closing>
    </div>
  );
}
