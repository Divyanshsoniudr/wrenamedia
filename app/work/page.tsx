import type { Metadata } from 'next';
import Link from 'next/link';
import Closing from '@/components/Closing';
import Shot from '@/components/Shot';
import { getWork } from '@/lib/work';
import './styles.css';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Shopify conversion projects: one stop changed at a time, measured before the next change.',
  alternates: { canonical: '/work' },
};

export default function WorkPage() {
  return (
    <div className="pg-work">
<section className="wrap" id="work" style={{ paddingTop: '72px' }}>
<h1 className="h h1" style={{ maxWidth: '1100px' }}>Changes, one stop at a time.</h1>
<p className="lede" style={{ marginTop: '32px' }}>Each project changes one stop in the store, then measures the result before the next change.</p>
<nav className="filters" aria-label="Filter projects">
<Link className="filter" href="/work" aria-current="true">All</Link><Link className="filter" href="/work">Product page</Link><Link className="filter" href="/work">Checkout</Link><Link className="filter" href="/work">Theme sections</Link>
</nav>
</section>
<section className="wrap" style={{ paddingTop: '56px' }}>
<h2 className="h" style={{ position: 'absolute', left: '-9999px' }}>Projects</h2>
<div className="projects">{getWork().map((p, i) => (
      <article key={p.store} className={i % 2 ? 'proj proj--flip' : 'proj'}>
        <Shot kind={p.kind} />
        <div>
          <span className="proj__tag">{p.tag}</span>
          <h3 className="h h3" style={{ marginTop: '8px', fontSize: '40px' }}>{p.store}</h3>
          <p className="proj__fig">{p.figure}</p>
          <p className="proj__metric">{p.metric}, four weeks after release</p>
          <p className="body" style={{ marginTop: '16px' }}>{p.summary}</p>
          {p.caseStudy && <Link className="link" href={p.caseStudy}>Read the case study</Link>}
        </div>
      </article>
    ))}</div>
</section>
      <Closing title={<>Want the same question asked about your store?</>}>The free audit names the stops on your store and ranks them by expected impact.</Closing>
    </div>
  );
}
