'use client';

import { Children, useEffect, useLayoutEffect, useRef, type ReactNode } from 'react';

function syncTrack(track: HTMLSpanElement) {
  const group = track.parentElement;
  if (!group) return;

  const selected = group.querySelector<HTMLElement>(
    ':scope > [aria-pressed="true"], :scope > [aria-current]',
  );
  if (!selected?.offsetWidth) {
    track.removeAttribute('data-visible');
    return;
  }

  track.style.setProperty('--track-x', `${selected.offsetLeft}px`);
  track.style.setProperty('--track-y', `${selected.offsetTop}px`);
  track.style.setProperty('--track-width', `${selected.offsetWidth}px`);
  track.style.setProperty('--track-height', `${selected.offsetHeight}px`);
  track.dataset.visible = '';
}

export function SelectionTrack({ selection }: { selection: string | number | boolean }) {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    if (ref.current) syncTrack(ref.current);
  }, [selection]);

  useEffect(() => {
    const track = ref.current;
    const parent = track?.parentElement;
    if (!track || !parent) return;
    const resize = new ResizeObserver(() => syncTrack(track));
    resize.observe(parent);
    for (const child of parent.children) {
      if (child !== track) resize.observe(child);
    }
    return () => resize.disconnect();
  }, []);

  return <span className="selection-track" aria-hidden="true" ref={ref} />;
}

export function SlidingPanels({ active, children, className, loop = false }: {
  active: number;
  children: ReactNode;
  className?: string;
  loop?: boolean;
}) {
  const panels = Children.toArray(children);
  return (
    <div className={`sliding-panels ${className ?? ''}`} aria-live="polite" aria-atomic="true">
      {panels.map((child, index) => {
        let distance = index - active;
        if (loop && Math.abs(distance) > panels.length / 2) {
          distance -= Math.sign(distance) * panels.length;
        }
        return (
          <div
            key={index}
            className="sliding-panel"
            data-position={distance === 0 ? 'current' : distance < 0 ? 'previous' : 'next'}
            aria-hidden={distance !== 0}
            inert={distance !== 0}
          >
            {child}
          </div>
        );
      })}
    </div>
  );
}

export function CurrencyMark({ mark }: { mark: string }) {
  const spaced = /^[A-Za-z\u0600-\u06ff]/.test(mark);
  return <><bdi>{mark}</bdi>{spaced ? '\u00a0' : ''}</>;
}

export function RollingPrice({ currency, mark, monthly, annual, yearly, unit, yearlyUnit }: {
  currency: string;
  mark: string;
  monthly: string;
  annual: string;
  yearly: boolean;
  unit: string;
  yearlyUnit: string;
}) {
  const amount = yearly ? annual : monthly;
  const period = yearly ? yearlyUnit : unit;
  const width = Math.max(monthly.length, annual.length);
  const monthlyDigits = monthly.padStart(width);
  const annualDigits = annual.padStart(width);

  return (
    <div className="price rolling-price" data-yearly={yearly || undefined} data-long-price={width + mark.length > 11 || undefined}>
      <span className="price-numerals" aria-hidden="true">
        <CurrencyMark mark={mark} />
        {Array.from(monthlyDigits, (digit, index) => {
          const alternate = annualDigits[index];
          return digit === alternate ? digit : (
            <span className="price-digit" key={index} data-empty-monthly={digit === ' ' || undefined} data-empty-annual={alternate === ' ' || undefined}>
              <span className="price-wheel"><span>{digit}</span><span>{alternate}</span></span>
            </span>
          );
        })}
      </span>
      <small className="price-period" key={period} aria-hidden="true">{period}</small>
      <span className="motion-sr" role="status">{currency} {amount} {period}</span>
    </div>
  );
}
