import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { bookingUrl, navigation, showTestimonials } from '../content/site';
import { Action, Brand, Media, SectionTitle } from './ui';
import { PixelVisual } from './pixel-visuals';

const footerNavigation = [
  navigation[0],
  navigation[1],
  navigation[3],
  navigation[2],
  { label: 'Data', href: '/#data' },
];

const footerAgency = [
  { label: 'Results', href: '/#achievements' },
  navigation[4],
  ...(showTestimonials ? [{ label: 'Reviews', href: '/#reviews' }] : []),
  navigation[5],
];

export function Footer() {
  return (
    <footer className="site-footer frame">
      <div className="footer-main" data-reveal="stagger">
        <Brand />
        <div className="footer-columns">
          <div className="footer-group">
            <p>Navigate</p>
            {footerNavigation.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
          </div>
          <div className="footer-group">
            <p>Agency</p>
            {footerAgency.map(({ href, label }) => (
              <Link key={href} href={href}>{label}{label === 'Cases' && <span className="nav-count">6</span>}</Link>
            ))}
          </div>
          <div className="footer-group">
            <p>Socials</p>
            <a href="https://www.x.com" aria-label="Twitter"><span aria-hidden="true">𝕏</span>Twitter</a>
            <a href="https://www.linkedin.com" aria-label="LinkedIn"><span className="linkedin-mark" aria-hidden="true">in</span>LinkedIn</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom" data-reveal="up">
        <div>
          <span>© 2026 All rights reserved.</span>
          <Link href="/terms">Terms</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/404">404</Link>
        </div>
        <a href="https://bluestar.supply/">Created by Bluestar Supply.</a>
      </div>
    </footer>
  );
}

export function ContactPanel({ home = false }: { home?: boolean }) {
  return (
    <section id="contact" className={`contact-panel ${home ? 'contact-panel--home' : ''}`} aria-labelledby="contact-title">
      <div className="contact-copy grid-thirds">
        <h2 id="contact-title" className="side-title">Let's build your first agent.</h2>
        <div className="actions">
          <Action href={bookingUrl} rollLetters>Get in touch</Action>
          <Action href={home ? '/case-studies' : '/#process'} variant="dark" rollLetters>{home ? 'Read cases' : 'How we work'}</Action>
        </div>
      </div>
      <div className="contact-art"><PixelVisual mode="plant" /></div>
    </section>
  );
}

const caseCards = [
  { slug: 'granite', name: 'Granite' },
  { slug: 'rail', name: 'Rail' },
  { slug: 'leap', name: 'Leap' },
  { slug: 'coreos', name: 'CoreOS' },
  { slug: 'kestrel', name: 'Kestrel' },
  { slug: 'horizon', name: 'Horizon' },
];

export function CaseGrid({ home = false }: { home?: boolean }) {
  return (
    <>
      <SectionTitle as={home ? 'h2' : 'h1'}>Cases</SectionTitle>
      <div className={`case-grid ${home ? 'case-grid--preview' : ''}`}>
        {(home ? caseCards.slice(0, 3) : caseCards).map(({ slug, name }) => (
          <Link key={slug} href={`/case-studies/${slug}`} className={`case-card case-card--${slug}`} data-reveal="up" data-reactive>
            <Media name={`outline-${slug}`} className="case-card-art" />
            <span>{name}</span>
            <ArrowUpRight className="case-arrow" size={18} aria-hidden="true" />
          </Link>
        ))}
      </div>
      {home && <div className="case-index-links" data-reveal="stagger">
        <Action href="/case-studies" variant="plain" arrow>Read all cases</Action>
        <Action href="/case-studies">Read all cases</Action>
      </div>}
    </>
  );
}
