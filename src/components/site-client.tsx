'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { contactUrl, navigation, showHomeCases, showTestimonials } from '../content/site';
import { Action, FalakMark, Brand } from './ui';
import { SelectionTrack } from './motion-controls';

function BookingBar({ opening }: { opening: boolean }) {
  const markCount = 31;
  function renderMarks(fromRight: boolean) {
    return Array.from({ length: markCount }, (_, index) => {
      const distance = fromRight ? markCount - 1 - index : index;
      return <FalakMark
        key={index}
        className={index % 7 === 4 || index % 11 === 8 ? 'booking-mark illuminated' : 'booking-mark'}
        style={{ '--booking-wave-delay': `${410 + distance * 13}ms` } as CSSProperties}
      />;
    });
  }

  return (
    <div className="booking-bar" data-opening={opening || undefined}>
      <div className="booking-inner frame">
        <div className="booking-pixels" aria-hidden="true">{renderMarks(true)}</div>
        <a href={contactUrl}><span>Now booking</span> builds for <span className="desktop-month">january </span>2027</a>
        <div className="booking-pixels" aria-hidden="true">{renderMarks(false)}</div>
      </div>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState('');
  const activeLink = pathname.startsWith('/case-studies') ? 'cases' : isHome ? section : '';
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const desktop = window.matchMedia('(min-width: 810px)');
    const onResize = () => { if (desktop.matches) setOpen(false); };
    window.addEventListener('keydown', onKey);
    desktop.addEventListener('change', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', onResize);
    };
  }, [open]);

  useEffect(() => {
    if (pathname !== '/') return;
    const ids = ['services', 'process', 'security', 'pricing', 'cases', 'faq'];
    let frame = 0;
    function updateSection() {
      const selected = ids.find((id) => {
        const bounds = document.getElementById(id)?.getBoundingClientRect();
        return bounds && bounds.top <= 120 && bounds.bottom > 120;
      });
      setSection(selected ?? '');
    }
    function onScroll() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateSection);
    }
    updateSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, [pathname]);

  function renderLinks() {
    return navigation.filter(({ href }) => !isHome || showHomeCases || href !== '/case-studies').map(({ label, href, count }) => {
      const isCurrent = label === 'Cases'
        ? pathname.startsWith('/case-studies') || (pathname === '/' && section === 'cases')
        : pathname === '/' && href.endsWith(`#${section}`) && section !== '';
      return (
        <Link
          key={label}
          href={href}
          onClick={() => setOpen(false)}
          className={isCurrent ? 'nav-link is-current' : 'nav-link'}
          aria-current={isCurrent ? label === 'Cases' && pathname !== '/' ? 'page' : 'location' : undefined}
        >
          {label}{count && <span className="nav-count">{count}</span>}
        </Link>
      );
    });
  }

  return (
    <>
      <BookingBar opening={isHome} />
      <header className={open ? 'site-header menu-open' : 'site-header'} data-home={isHome || undefined}>
        <div className="nav-inner frame">
          <Brand />
          <nav className="desktop-nav has-selection-track" aria-label="Main navigation">
            <SelectionTrack selection={activeLink} />
            {renderLinks()}
          </nav>
          <div className="desktop-contact"><Action href={contactUrl} size="small">Get in touch</Action></div>
          <div className="mobile-contact">
            <Action href={contactUrl} size="small">Get started</Action>
            <button
              ref={toggle}
              type="button"
              className="menu-button"
              aria-label={open ? 'Close menu' : 'Menu'}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => setOpen(!open)}
            >
              <span /><span />
            </button>
          </div>
        </div>
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Main navigation" aria-hidden={!open} inert={!open} data-open={open || undefined}>
          {renderLinks()}
          <Action href={contactUrl}>Get started</Action>
        </nav>
      </header>
    </>
  );
}

const footerAgency = [
  { label: 'Results', href: '/#achievements' },
  navigation[4],
  ...(showTestimonials ? [{ label: 'Reviews', href: '/#reviews' }] : []),
  navigation[5],
];

export function FooterAgencyLinks() {
  const isHome = usePathname() === '/';
  const links = isHome && !showHomeCases
    ? footerAgency.filter(({ href }) => href !== '/case-studies' && href !== '/#achievements')
    : footerAgency;
  return links.map(({ href, label }) => (
    <Link key={href} href={href}>{label}{label === 'Cases' && <span className="nav-count">6</span>}</Link>
  ));
}
