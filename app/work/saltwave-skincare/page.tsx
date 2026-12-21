import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import creamJar from '@/assets/photos/creamjar.jpg';
import Closing from '@/components/Closing';
import './styles.css';

export const metadata: Metadata = {
  title: 'Case study',
  description: 'How moving the buy button above the fold on a phone raised add-to-cart rate for Saltwave Skincare.',
  alternates: { canonical: '/work/saltwave-skincare' },
};

export default function CaseStudyPage() {
  return (
    <div className="pg-case-study">
<section className="wrap" style={{ paddingTop: '72px' }}>
<div className="cs-hero">
<h1 className="h h1">Saltwave Skincare: add-to-cart up 18% after one product page fix.</h1>
<dl className="glance" aria-label="Project facts">
<p className="glance__head">Project facts</p>
<div><dt>Store</dt><dd>Saltwave Skincare</dd></div>
<div><dt>Category</dt><dd>Skincare</dd></div>
<div><dt>Stop changed</dt><dd>Product page, on phones</dd></div>
<div><dt>What changed</dt><dd>Buy button and delivery date moved above the fold</dd></div>
<div><dt>Measured</dt><dd>Four weeks after release, against the four weeks before</dd></div>
</dl>
</div>
</section>
<section className="wrap" style={{ paddingTop: '56px' }}>
<div className="result">
<div><h2 className="h" style={{ fontSize: '28px' }}>Result</h2><p className="result__fig" style={{ marginTop: '24px' }}>+18%</p></div>
<p className="body" style={{ fontSize: '22px' }}>Add-to-cart rate, four weeks after release, compared with the four weeks before. Orders per visit rose 11% over the same period.</p>
</div>
</section>
<section className="sec wrap">
<h2 className="h h2">What was holding the page back?</h2>
<p className="lede" style={{ marginTop: '24px', maxWidth: '820px' }}>On a phone, shoppers scrolled past the images and a long description before they found the buy button. Most left without adding to cart.</p>
<div className="ba">
<figure className="ba__panel" style={{ margin: '0' }} aria-label="Before: buy button below the fold">
<span className="ba__label">Before</span><div className="ba__stack">
<Image src={creamJar} className="blk" alt="" style={{ height: '200px', width: '100%', objectFit: 'cover', background: 'var(--green)' }} />
<span className="blk" style={{ height: '16px', width: '80%', background: 'var(--ink)' }}></span>
<span className="blk" style={{ height: '12px', width: '95%', background: 'var(--ink)', opacity: '.25' }}></span>
<span className="blk" style={{ height: '12px', width: '90%', background: 'var(--ink)', opacity: '.25' }}></span>
<span className="blk" style={{ height: '12px', width: '92%', background: 'var(--ink)', opacity: '.25' }}></span>
<span className="blk" style={{ height: '12px', width: '70%', background: 'var(--ink)', opacity: '.25' }}></span>
<span className="blk" style={{ height: '14px', width: '30%', background: 'var(--ink)', marginTop: '52px' }}></span>
<span className="blk" style={{ height: '48px', background: 'var(--hot)' }}></span>
</div>
<div className="ba__fold"><span>Fold</span></div>
</figure>
<figure className="ba__panel ba__panel--after" style={{ margin: '0' }} aria-label="After: buy button under the price">
<span className="ba__label">After</span><div className="ba__stack">
<Image src={creamJar} className="blk" alt="" style={{ height: '200px', width: '100%', objectFit: 'cover', background: 'var(--green)' }} />
<span className="blk" style={{ height: '16px', width: '80%', background: 'var(--ink)' }}></span>
<span className="blk" style={{ height: '14px', width: '30%', background: 'var(--ink)' }}></span>
<span className="blk an-rise" style={{ height: '48px', background: 'var(--hot)' }}></span>
<span className="blk an-rise" style={{ height: '34px', background: 'var(--yellow)' }}></span>
<span className="blk" style={{ height: '14px', width: '50%', background: 'var(--ink)' }}></span>
</div>
<div className="ba__fold"><span>Fold</span></div>
</figure>
</div>
</section>
<section className="sec wrap">
<div className="cs-split">
<div>
<h2 className="h h2">What changed?</h2>
<p className="body" style={{ marginTop: '24px' }}>Three changes, released together. Each one is live on the store today.</p>
</div>
<div>
<ul className="checks" style={{ marginTop: '32px' }}>
<li><svg className="ico" width="32" height="32" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M176.49,95.51a12,12,0,0,1,0,17l-56,56a12,12,0,0,1-17,0l-24-24a12,12,0,1,1,17-17L112,143l47.51-47.52A12,12,0,0,1,176.49,95.51ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z"></path></svg>Buy button moved directly under the price.</li>
<li><svg className="ico" width="32" height="32" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M176.49,95.51a12,12,0,0,1,0,17l-56,56a12,12,0,0,1-17,0l-24-24a12,12,0,1,1,17-17L112,143l47.51-47.52A12,12,0,0,1,176.49,95.51ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z"></path></svg>Delivery date shown next to the button.</li>
<li><svg className="ico" width="32" height="32" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M176.49,95.51a12,12,0,0,1,0,17l-56,56a12,12,0,0,1-17,0l-24-24a12,12,0,1,1,17-17L112,143l47.51-47.52A12,12,0,0,1,176.49,95.51ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z"></path></svg>Review summary placed above the description.</li>
</ul>
</div>
</div>
</section>
      <Closing title={<>Want a stop like this checked on your store?</>}>The free audit lists the stops and ranks them by expected impact.</Closing>
    </div>
  );
}
