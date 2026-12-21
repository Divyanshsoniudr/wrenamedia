import type { Metadata } from 'next';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/figtree';
import './globals.css';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import Loader from '@/components/Loader';
import Analytics from '@/components/Analytics';

export const metadata: Metadata = {
  // Set SITE_URL to the live domain before launch; used for canonical links and the sitemap.
  metadataBase: new URL(process.env.SITE_URL ?? 'http://localhost:3000'),
  title: { default: 'Wrena Media: Shopify conversion work', template: '%s | Wrena Media' },
  icons: { icon: '/favicon.svg' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* skip the loader on later page views in the same visit, before anything paints */}
        <script dangerouslySetInnerHTML={{ __html: "try{if(sessionStorage.getItem('wm-loader'))document.documentElement.classList.add('wm-seen')}catch(e){}" }} />
      </head>
      <body>
        <Loader />
        <SiteNav />
        <main id="main">{children}</main>
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
