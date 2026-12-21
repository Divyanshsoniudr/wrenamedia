import Image from 'next/image';
import textiles from '@/assets/photos/textiles.jpg';
import backpack from '@/assets/photos/backpack.jpg';
import flatlay from '@/assets/photos/flatlay.jpg';

/** Animated layout sample for a Work project: product page, checkout or theme sections. */
export default function Shot({ kind }: { kind: 'product' | 'checkout' | 'theme' }) {
  if (kind === 'product') return (
<figure className="shot" style={{ margin: '0' }} aria-label="Animated layout of the fix">
<div className="shot__bar"><i></i></div>
<div className="shot__body"><div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', height: '100%' }}>
<Image src={flatlay} className="blk" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', background: 'var(--green)' }} />
<div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
<span className="blk" style={{ height: '18px', width: '85%', background: 'var(--ink)' }}></span>
<span className="blk" style={{ height: '14px', width: '40%', background: 'var(--ink)' }}></span>
<span className="blk an-up" style={{ height: '44px', background: 'var(--hot)', marginTop: '6px' }}></span>
<span className="blk" style={{ height: '32px', background: 'var(--yellow)' }}></span>
</div></div></div>
</figure>
  );
  if (kind === 'checkout') return (
<figure className="shot" style={{ margin: '0' }} aria-label="Animated layout of the fix">
<div className="shot__bar"><i></i></div>
<div className="shot__body"><div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: '20px', height: '100%' }}>
<div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
<span className="blk" style={{ height: '34px', border: '1px solid var(--line)' }}></span>
<span className="blk an-gone" style={{ height: '34px', border: '1px solid var(--line)' }}></span>
<span className="blk" style={{ height: '34px', border: '1px solid var(--line)' }}></span>
<span className="blk an-gone" style={{ height: '34px', border: '1px solid var(--line)' }}></span>
<span className="blk" style={{ height: '44px', background: 'var(--hot)', marginTop: 'auto' }}></span>
</div>
<div style={{ background: 'var(--yellow)', borderRadius: '8px', padding: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
<Image src={textiles} alt="" style={{ display: 'block', width: '100%', height: '72px', objectFit: 'cover', borderRadius: '6px', background: 'var(--green)' }} />
<span className="blk" style={{ height: '12px', width: '80%', background: 'var(--ink)' }}></span>
<span className="blk" style={{ height: '12px', width: '60%', background: 'var(--ink)' }}></span>
<span className="blk" style={{ height: '12px', width: '70%', background: 'var(--ink)', marginTop: 'auto' }}></span>
</div></div></div>
</figure>
  );
  return (
<figure className="shot" style={{ margin: '0' }} aria-label="Animated layout of the fix">
<div className="shot__bar"><i></i></div>
<div className="shot__body"><div style={{ display: 'flex', flexDirection: 'column', gap: '12px', height: '100%' }}>
<Image src={backpack} alt="" style={{ display: 'block', width: '100%', height: '96px', objectFit: 'cover', borderRadius: '8px', flex: 'none', background: 'var(--yellow)' }} />
<div style={{ display: 'flex', gap: '8px' }}><span className="blk an-star" style={{ height: '18px', width: '18px', background: 'var(--yellow)' }}></span><span className="blk an-star" style={{ height: '18px', width: '18px', background: 'var(--yellow)' }}></span><span className="blk an-star" style={{ height: '18px', width: '18px', background: 'var(--yellow)' }}></span><span className="blk an-star" style={{ height: '18px', width: '18px', background: 'var(--yellow)' }}></span><span className="blk an-star" style={{ height: '18px', width: '18px', background: 'var(--yellow)' }}></span></div>
<span className="blk" style={{ height: '14px', width: '90%', background: 'var(--ink)' }}></span>
<span className="blk" style={{ height: '14px', width: '70%', background: 'var(--ink)' }}></span>
<span className="blk" style={{ height: '40px', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', borderRadius: '0', marginTop: '12px' }}></span>
<span className="blk" style={{ height: '40px', borderBottom: '1px solid var(--line)', borderRadius: '0' }}></span>
<span className="blk" style={{ height: '40px', background: 'var(--green)' }}></span>
</div></div>
</figure>
  );
}
