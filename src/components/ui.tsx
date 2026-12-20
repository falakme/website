import { markPath, markViewBox } from './falak-symbol';
import type { CSSProperties, ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { siteName } from '../content/site';

export function FalakMark({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg className={className} style={style} width="17" height="16" viewBox={markViewBox} aria-hidden="true">
      <path fill="currentColor" d={markPath} />
    </svg>
  );
}

export function Brand() {
  return <Link className="brand" href="/" aria-label={`${siteName} home`}><FalakMark style={{ width: 23, height: 22 }} />{siteName}</Link>;
}

export function Action({
  href,
  children,
  variant = 'light',
  size = 'normal',
  arrow = false,
  rollLetters = false,
}: {
  href: string;
  children: ReactNode;
  variant?: 'light' | 'dark' | 'outline' | 'plain';
  size?: 'large' | 'normal' | 'small';
  arrow?: boolean;
  rollLetters?: boolean;
}) {
  const rollingText = rollLetters && typeof children === 'string' ? children : undefined;
  const contents = <>
    {rollingText ? (
      <span className="action-label action-label--letters" aria-hidden="true">
        {Array.from(rollingText, (letter, index) => (
          <span className="action-letter" key={index} style={{ '--letter-delay': `${index * 11}ms` } as CSSProperties}>
            <span>{letter}</span><span aria-hidden="true">{letter}</span>
          </span>
        ))}
      </span>
    ) : (
      <span className="action-label"><span>{children}</span><span aria-hidden="true">{children}</span></span>
    )}
    {arrow && <ArrowRight size={18} aria-hidden="true" />}
  </>;
  const className = `action action--${variant} action--${size}`;
  return href.startsWith('/') || href.startsWith('#')
    ? <Link href={href} className={className} data-control aria-label={rollingText}>{contents}</Link>
    : <a href={href} className={className} data-control aria-label={rollingText}>{contents}</a>;
}

export function Band({ pattern = 'empty' }: { pattern?: 'empty' | 'diagonal' | 'zigzag' }) {
  return <div className={`band band--${pattern} crossed`} data-reveal="line" aria-hidden="true"><i /><i /><i /><i /></div>;
}

export function SectionTitle({ children, as: Tag = 'h2' }: { children: ReactNode; as?: 'h1' | 'h2' }) {
  return <div className="section-title grid-thirds"><Tag data-load={Tag === 'h1' ? 'rise' : undefined} data-reveal={Tag === 'h2' ? 'title' : undefined}>{children}</Tag></div>;
}

export function Media({ name, alt = '', className, eager }: { name: string; alt?: string; className?: string; eager?: boolean }) {
  // These small, pre-sized WebP assets are served directly from the public directory.
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={className} src={`/media/${name}.webp`} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
}
