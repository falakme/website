'use client';

import { useEffect, useId, useRef, useState, type CSSProperties, type TouchEvent } from 'react';
import {
  Activity, ArrowLeft, BookOpen, ChartNoAxesColumnIncreasing,
  ChevronDown, CirclePlus, Clock3, Copy, Flag, Globe, Headset, LifeBuoy, Map,
  Search, ShieldCheck, SlidersHorizontal, Sparkles,
} from 'lucide-react';
import { achievements, dataLayers, plans, questions, reviews, security } from '../content/home';
import { contactUrl } from '../content/site';
import { basePricingCurrency, convertPrice, getCurrencyMark, isPricingCurrency } from '../lib/currency';
import { PlanMark } from './home-art';
import { SecurityLayerIcon, SecurityStackArt } from './security-stack';
import { PixelVisual } from './pixel-visuals';
import { Action, Media } from './ui';
import { CurrencyMark } from './currency-mark';
import { RollingPrice, SelectionTrack, SlidingPanels } from './motion-controls';

const achievementIcons = [Globe, ChartNoAxesColumnIncreasing, Map, Activity];

export function Achievements() {
  const [active, setActive] = useState(0);
  return (
    <div className="achievements-panel grid-thirds" data-reveal="stagger">
      <h2>Achievements</h2>
      <div className="segmented achievement-tabs has-selection-track" role="group" aria-label="Industry">
        <SelectionTrack selection={active} />
        {achievements.map(({ category }, index) => {
          const Icon = achievementIcons[index];
          return <button type="button" aria-pressed={active === index} onClick={() => setActive(index)} key={category}><Icon size={14} />{category}</button>;
        })}
      </div>
      <SlidingPanels active={active} className="achievement-copy">
        {achievements.map(({ category, claims }, categoryIndex) => (
          <p key={category}>
            {claims.map(([name, description], index) => (
              <span key={name}>
                <Media name={`result-${categoryIndex}-${index}`} alt={name} /> {description}{' '}
              </span>
            ))}
          </p>
        ))}
      </SlidingPanels>
      <Action href="/case-studies" variant="outline" size="large">Read cases</Action>
    </div>
  );
}

export function Security() {
  const [active, setActive] = useState(0);
  return (
    <div className="security-panel">
      <div className="security-copy">
        <h2 className="side-title">Secure<br />by design.</h2>
        <div className="security-options" role="group" aria-label="Security features">
          {security.map(({ title, description }, index) => (
            <button
              key={title}
              className="security-row"
              type="button"
              aria-pressed={active === index}
              onClick={() => setActive(index)}
            >
              <SecurityLayerIcon index={index} />
              <span><strong>{title}</strong> {description}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="security-visual grid-thirds" data-security-visual><SecurityStackArt active={active} /></div>
    </div>
  );
}

const featureIcons = [
  [Search, Map, Clock3, Flag, ArrowLeft],
  [Sparkles, Copy, ShieldCheck, BookOpen, LifeBuoy],
  [Headset, Activity, SlidersHorizontal, CirclePlus, ArrowLeft],
];

function PriceFeature({ label, explanation, Icon }: { label: string; explanation?: string; Icon: typeof Search }) {
  const [clicked, setClicked] = useState(false);
  const id = useId();
  const [dismissed, setDismissed] = useState(false);
  return (
    <li className="price-feature">
      <Icon size={17} strokeWidth={1.55} aria-hidden="true" />
      {explanation ? (
        <span className={`feature-explained ${clicked ? 'feature-explained--open' : ''}`} data-dismissed={dismissed || undefined} onPointerLeave={() => setDismissed(false)}>
          <button
            type="button"
            aria-describedby={id}
            onClick={() => { setDismissed(false); setClicked(!clicked); }}
            onBlur={() => { setClicked(false); setDismissed(false); }}
            onKeyDown={(event) => {
              if (event.key === 'Escape') { setClicked(false); setDismissed(true); }
            }}
          >{label}</button>
          <span role="tooltip" id={id}>{explanation}</span>
        </span>
      ) : <span>{label}</span>}
    </li>
  );
}

export function Pricing() {
  const [yearly, setYearly] = useState(false);
  const [featured, setFeatured] = useState(0);
  const [pricing, setPricing] = useState(basePricingCurrency);
  const { currency } = pricing;
  const mark = getCurrencyMark(currency);
  const formatter = new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en');
  const formatPrice = (amount: number) => formatter.format(convertPrice(amount, pricing));

  useEffect(() => {
    const controller = new AbortController();

    async function localizePricing() {
      try {
        const response = await fetch('/api/pricing-currency', { signal: controller.signal });
        if (!response.ok) return;
        const result: unknown = await response.json();
        if (!controller.signal.aborted && isPricingCurrency(result)) setPricing(result);
      } catch {
        // The static site and network failures keep the original AED prices.
      }
    }

    void localizePricing();
    return () => controller.abort();
  }, []);

  return (
    <div className="pricing-panel">
      <div className="pricing-title grid-thirds" data-reveal="stagger">
        <div className="pricing-heading">
          <h2>Our pricing</h2>
          <p>Prices shown in {currency}{currency === 'AED' ? '.' : ', rounded up from AED.'}</p>
        </div>
        <div className="segmented has-selection-track" role="group" aria-label="Billing period">
          <SelectionTrack selection={yearly} />
          <button type="button" onClick={() => setYearly(false)} aria-pressed={!yearly}>Monthly</button>
          <button type="button" onClick={() => setYearly(true)} aria-pressed={yearly}>Yearly</button>
        </div>
      </div>
      <div className="pricing-grid" onPointerLeave={() => setFeatured(0)}>
        {plans.map(({ name, unit, price, annualPrice, features }, index) => {
          const monthlyAmount = formatPrice(price);
          return (
            <article
              className={featured === index ? 'price-card highlighted' : 'price-card'}
              key={name}
              data-reveal="up"
              data-reactive
              onPointerEnter={(event) => { if (event.pointerType === 'mouse') setFeatured(index); }}
              onFocus={() => setFeatured(index)}
            >
              <div className="price-card-title"><h3>{name}</h3><PlanMark /></div>
              {annualPrice !== undefined
                ? <RollingPrice currency={currency} mark={mark} monthly={monthlyAmount} annual={formatPrice(annualPrice)} yearly={yearly} unit={unit} yearlyUnit="/year" />
                : <div className="price" data-long-price={monthlyAmount.length + mark.length > 11 || undefined}>
                    <span className="price-numerals"><CurrencyMark currency={currency} mark={mark} />{monthlyAmount}</span><small>{unit}</small>
                  </div>}
              <ul>{features.map(([label, explanation], feature) => (
                <PriceFeature key={label} label={label} explanation={explanation} Icon={featureIcons[index][feature]} />
              ))}</ul>
              <Action href={contactUrl} variant={featured === index ? 'light' : 'dark'} size="large" arrow>Get started</Action>
            </article>
          );
        })}
      </div>
      <div className="enterprise-row" data-reveal="stagger">
        <p>Looking for a custom enterprise plan?</p>
        <Action href={contactUrl} variant="outline" size="large">Get in touch</Action>
      </div>
    </div>
  );
}

const dataGlyphs = [
  [
    '......#......', '......#......', '.....##......', '.....#.#.....', '....#.#.#....',
    '...#..#..#...', '..#...#...#..', '..#..#.#..#..', '.#...#.#...#.', '#....#.#....#',
  ],
  [
    '#....#....#', '.#...#...#.', '..#..#..#..', '...#.#.#...', '....###....',
    '.....#.....', '.....#.....', '.....#.....', '.....#.....', '.....#.....',
  ],
  [
    '.....##.....', '....####....', '.....##.....', '.##..##..##.', '####....####',
    '.##......##.', '....####....', '.....##.....', '.....##.....', '............',
  ],
];

function DataLayerIcon({ index }: { index: number }) {
  return (
    <svg className="data-layer-icon" viewBox="0 0 14 12" width="25" height="25" aria-hidden="true">
      {dataGlyphs[index].flatMap((row, y) => [...row].map((pixel, x) =>
        pixel === '#' ? <rect key={`${x}-${y}`} x={x + (14 - row.length) / 2} y={y + 1.5} width=".68" height=".68" fill="currentColor" /> : null,
      ))}
    </svg>
  );
}
const layerRotationMs = 8400;

export function DataNetwork() {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [running, setRunning] = useState(false);
  const area = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = area.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.intersectionRatio >= .18), { threshold: .18 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) {
      setRunning(false);
      return;
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer: number | undefined;
    const schedule = () => {
      window.clearTimeout(timer);
      setRunning(!reduced.matches);
      if (!reduced.matches) {
        timer = window.setTimeout(() => setActive((value) => (value + 1) % dataLayers.length), layerRotationMs);
      }
    };
    schedule();
    reduced.addEventListener('change', schedule);
    return () => {
      window.clearTimeout(timer);
      reduced.removeEventListener('change', schedule);
    };
  }, [active, inView]);

  return (
    <div className="data-panel" ref={area}>
      <div className="data-copy">
        <h2 className="side-title">Rooted in<br />your data</h2>
        <div className="data-accordion" data-running={running || undefined} style={{ '--layer-duration': `${layerRotationMs}ms` } as CSSProperties}>
          {dataLayers.map(({ name, description }, index) => (
            <div className="data-layer" key={name}>
              <button type="button" aria-expanded={active === index} aria-controls={`data-layer-${index}`} onClick={() => setActive(index)}>
                <DataLayerIcon index={index} />{name}
                {active === index && (
                  <svg className="layer-progress" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                    <circle cx="8" cy="8" r="6.25" />
                    <circle cx="8" cy="8" r="6.25" pathLength="1" className="layer-progress-fill" />
                  </svg>
                )}
              </button>
              <div className="data-layer-panel" id={`data-layer-${index}`} aria-hidden={active !== index}>
                <div><p>{description}</p></div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="data-visual"><PixelVisual mode="bonsai" active={active} /></div>
    </div>
  );
}

export function ReviewQuote({ quote, name, role, image, variant = '' }: {
  quote: string; name: string; role: string; image: string; variant?: string;
}) {
  return (
    <figure className={`review-quote ${variant}`}>
      <blockquote><span aria-hidden="true">"</span><p>{quote}</p></blockquote>
      <figcaption>
        <Media name={image} />
        <div><span>{name}</span><span>{role}</span></div>
      </figcaption>
    </figure>
  );
}

export function Reviews() {
  const [active, setActive] = useState(0);
  const deck = useRef<HTMLDivElement>(null);
  const brands = useRef<HTMLDivElement>(null);
  const gesture = useRef<{ x: number; y: number; horizontal?: boolean } | null>(null);

  function selectReview(index: number, moveFocus = false) {
    setActive(index);
    if (moveFocus) brands.current?.querySelector<HTMLButtonElement>('[data-center]')?.focus();
  }

  function onTouchStart(event: TouchEvent) {
    if (event.touches.length !== 1) {
      endGesture();
      return;
    }
    const { clientX: x, clientY: y } = event.touches[0];
    gesture.current = { x, y };
  }

  function onTouchMove(event: TouchEvent) {
    const start = gesture.current;
    if (!start || event.touches.length !== 1) return;
    const dx = event.touches[0].clientX - start.x;
    const dy = event.touches[0].clientY - start.y;
    if (start.horizontal === undefined && Math.hypot(dx, dy) > 8) {
      start.horizontal = Math.abs(dx) > Math.abs(dy);
    }
    if (!start.horizontal || !deck.current) return;
    deck.current.dataset.dragging = '';
    deck.current.style.setProperty('--review-drag', `${Math.max(-46, Math.min(46, dx * .26))}px`);
  }

  function endGesture(event?: TouchEvent) {
    const start = gesture.current;
    gesture.current = null;
    const panel = deck.current;
    if (panel) {
      delete panel.dataset.dragging;
      panel.style.removeProperty('--review-drag');
    }
    if (event && start?.horizontal) {
      const moved = event.changedTouches[0].clientX - start.x;
      if (Math.abs(moved) > 36) {
        setActive((value) => (value + (moved < 0 ? 1 : reviews.length - 1)) % reviews.length);
      }
    }
  }

  const gestures = {
    onTouchStart,
    onTouchMove,
    onTouchEnd: (event: TouchEvent) => endGesture(event),
    onTouchCancel: () => endGesture(),
  };

  return (
    <>
      <div className="reviews-content grid-thirds" data-reveal="stagger">
        <h2 className="side-title">What our clients say</h2>
        <div className="review-deck" ref={deck} {...gestures}>
          <SlidingPanels active={active} className="review-panels" loop>
            {reviews.map((review) => <ReviewQuote key={review.company} {...review} />)}
          </SlidingPanels>
        </div>
      </div>
      <div
        className="review-brands"
        data-reveal="stagger"
        role="group"
        aria-label="Choose a client review"
        ref={brands}
        {...gestures}
        onKeyDown={(event) => {
          if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
          event.preventDefault();
          const offset = event.key === 'ArrowRight' ? 1 : reviews.length - 1;
          selectReview((active + offset) % reviews.length, true);
        }}
      >
        {[-2, -1, 0, 1, 2].map((offset) => {
          const index = (active + offset + reviews.length) % reviews.length;
          return <button
            key={offset}
            type="button"
            aria-label={`${reviews[index].company} review`}
            aria-pressed={offset === 0}
            data-center={offset === 0 || undefined}
            onClick={(event) => selectReview(index, event.detail === 0)}
            className={`review-brand review-brand--${Math.abs(offset)}`}
          ><Media key={reviews[index].company} name={reviews[index].logo} /></button>;
        })}
      </div>
    </>
  );
}

export function FaqItems({ single = false }: { single?: boolean }) {
  return <div className="faq-items">
    {(single ? questions.slice(0, 1) : questions).map(({ question, answer }) => (
      <details key={question} className="faq-item" data-reveal="up">
        <summary>{question}<ChevronDown size={15} aria-hidden="true" /></summary>
        <p>{answer}</p>
      </details>
    ))}
  </div>;
}
