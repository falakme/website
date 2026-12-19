import type { CSSProperties, ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { siteName } from '../content/site';

export function FalakMark({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg className={className} style={style} width="17" height="16" viewBox="0 0 17 16" aria-hidden="true">
      <path fill="currentColor" fillRule="evenodd" d="M15.228 1.465C17.071 3.224 17.278 6.009 15.714 8C17.278 9.991 17.071 12.776 15.228 14.535C13.384 16.295 10.466 16.493 8.381 15C6.296 16.493 3.377 16.295 1.534 14.535C-.309 12.776-.516 9.991 1.048 8C-.516 6.009-.309 3.224 1.534 1.465C3.377-.295 6.296-.493 8.381 1C10.466-.493 13.384-.295 15.228 1.465ZM5.32 7.999a3.009 3.009 0 1 0 6.018 0 3.009 3.009 0 0 0-6.018 0Z" />
    </svg>
  );
}

export function Brand() {
  return <Link className="brand" href="/" aria-label={`${siteName} home`}><FalakMark />{siteName}</Link>;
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
