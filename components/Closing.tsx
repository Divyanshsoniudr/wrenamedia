import Link from 'next/link';

export default function Closing({ title, children, cta = 'Get a free audit' }: { title: React.ReactNode; children: React.ReactNode; cta?: string }) {
  return (
    <section className="closing">
      <div className="wrap">
        <h2 className="h">{title}</h2>
        <p>{children}</p>
        <Link className="btn btn--yellow" href="/free-audit">{cta}</Link>
      </div>
    </section>
  );
}
