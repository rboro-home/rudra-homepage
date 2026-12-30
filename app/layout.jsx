import '@fontsource/rozha-one/latin.css';
import '@fontsource/rozha-one/latin-ext.css';
import '@fontsource/mukta/latin-400.css';
import '@fontsource/mukta/latin-600.css';
import '@fontsource/mukta/latin-700.css';
import './globals.css';
import Link from 'next/link';
import Header from '../components/Header';
import { links, nav } from '../lib/content';

const description = 'Rudra Harmony is a UK community interest company bringing communities together and supporting wellbeing through music and group singing.';
export const metadata = {
  metadataBase: new URL('https://rudraharmony.com'),
  title: { default: 'Rudra Harmony CIC: bringing communities together through music', template: '%s | Rudra Harmony' },
  description,
  openGraph: { title: 'Rudra Harmony CIC', description, images: ['/media/group.webp'], locale: 'en_GB', type: 'website' },
};
export const viewport = { themeColor: '#233E99' };

export default function Layout({ children }) {
  return (
    <html lang="en-GB">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <footer className="foot">
          <div className="foot-top">
            <img src="/media/logo.webp" width="900" height="374" alt="Rudra" loading="lazy" />
            <p className="foot-line">Supporting wellbeing,<br />bringing people together.</p>
          </div>
          <div className="foot-row">
            <nav aria-label="Footer">{nav.map(([h, l]) => <Link key={h} href={h}>{l}</Link>)}<Link href="/booking">Book us</Link><Link href="/feedback">Give feedback</Link><Link href="/privacy">Privacy</Link><Link href="/removal-request">Remove a photo or my details</Link></nav>
            <nav aria-label="Social"><a href={links.instagram}>Instagram</a><a href={links.facebook}>Facebook group</a></nav>
          </div>
          <p className="foot-about">Rudra Harmony CIC is a community interest company: a limited company that exists to benefit the community.</p>
          <small>© {new Date().getFullYear()} Rudra Harmony CIC. Registered in England and Wales, company number 17358062.</small>
        </footer>
      </body>
    </html>
  );
}
