import type { Metadata } from 'next';
import { siteName } from '../content/site';
import { Header } from '../components/site-client';
import { Footer } from '../components/site-sections';
import { SiteMotion } from '../components/site-motion';
import './globals.css';
import './home.css';
import './inner.css';
import './motion.css';
import './process-motion.css';
import './security-motion.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://falak.me'),
  openGraph: { siteName, type: 'website' },
  twitter: { card: 'summary_large_image' },
  title: {
    default: `${siteName} – AI Agency & Automation`,
    template: `%s – ${siteName} AI Agency`,
  },
  description: 'We design, build, and run your agents so your team doesn’t have to.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <SiteMotion />
      </body>
    </html>
  );
}
