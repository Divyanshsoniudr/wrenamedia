'use client';

import Link from 'next/link';
import { LogoMark } from '@/components/Logo';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

const PAGES = [
  ['Services', '/services'],
  ['Work', '/work'],
  ['About', '/about'],
  ['Contact', '/contact'],
] as const;

export default function SiteNav() {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (menu.current) menu.current.open = false;
  }, [pathname]);

  return (
    <>
      <a className="skip" href="#main">Skip to main content</a>
      <header className="nav">
        <div className="wrap">
          <div className="nav__bar">
            <Link className="nav__brand" href="/"><LogoMark /><span>Wrena Media</span></Link>
            <nav className="nav__links" aria-label="Main">
              {PAGES.map(([name, href]) => (
                <Link key={href} href={href} aria-current={pathname.startsWith(href) ? 'page' : undefined}>{name}</Link>
              ))}
            </nav>
            <div className="nav__end">
              <Link className="btn nav__btn" href="/free-audit">
                <span className="lg">Get a free audit</span><span className="sm">Free audit</span>
              </Link>
              <details className="menu" ref={menu}>
                <summary aria-label="Menu">
                  <svg className="ico ico-open" width="24" height="24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M228,128a12,12,0,0,1-12,12H40a12,12,0,0,1,0-24H216A12,12,0,0,1,228,128ZM40,76H216a12,12,0,0,0,0-24H40a12,12,0,0,0,0,24ZM216,180H40a12,12,0,0,0,0,24H216a12,12,0,0,0,0-24Z"></path></svg>
                  <svg className="ico ico-close" width="24" height="24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z"></path></svg>
                </summary>
                <nav className="menu__panel" aria-label="Menu">
                  {PAGES.map(([name, href]) => <Link key={href} href={href}>{name}</Link>)}
                  <Link href="/free-audit">Free store audit</Link>
                </nav>
              </details>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
