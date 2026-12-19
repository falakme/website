'use client';

import { useId, useState } from 'react';
import { Check, ChevronDown, Link2, Sparkles } from 'lucide-react';
import type { CaseStudy } from '../content/cases';

export function CopyUrl() {
  const [status, setStatus] = useState('Copy URL');
  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setStatus('Copied!');
    } catch {
      setStatus('Copy unavailable');
    }
  }

  return (
    <button type="button" className="copy-url" data-copied={status === 'Copied!' || undefined} onClick={copy} onBlur={() => setStatus('Copy URL')}>
      <span className="copy-symbol" aria-hidden="true"><Link2 size={17} /><Check size={17} /></span>
      <span aria-live="polite">{status}</span>
    </button>
  );
}

export function CaseSummary({ summary }: { summary: string }) {
  const [open, setOpen] = useState(false);
  return (
    <details className="case-summary" data-reveal="up" onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary><Sparkles size={17} />{open ? 'Case Summary' : 'Summarize Case'}<ChevronDown size={16} /></summary>
      <p>{summary}</p>
    </details>
  );
}

export function MetricChart({ chart }: { chart: CaseStudy['chart'] }) {
  const id = useId();
  const [hovered, setHovered] = useState<number | null>(null);
  const plot = { x: 37, y: 8, width: 560, height: 284 };
  const floor = plot.y + plot.height;
  const max = Number.parseFloat(chart.ticks[chart.ticks.length - 1]);
  const suffix = chart.ticks[0].endsWith('%') ? '%' : '';
  const points = chart.values.map((value, index) => ({
    x: plot.x + index * plot.width / (chart.values.length - 1),
    y: floor - value / max * plot.height,
  }));
  const outline = points.map((p, i) => {
    if (i === 0) return `M${p.x},${p.y}`;
    const previous = points[i - 1];
    const middle = (previous.x + p.x) / 2;
    return `C${middle},${previous.y} ${middle},${p.y} ${p.x},${p.y}`;
  }).join(' ');
  const area = `${outline} V${floor} H${plot.x}Z`;
  const active = hovered === null ? null : points[hovered];
  const valueLabel = hovered === null ? '' : `${chart.values[hovered]}${suffix}`;
  const edgeDots = Array.from({ length: 105 }, (_, index) => {
    const sample = index / 104 * (points.length - 1);
    const first = Math.min(Math.floor(sample), points.length - 2);
    const fraction = sample - first;
    const blend = fraction * fraction * (3 - 2 * fraction);
    return {
      x: plot.x + index * plot.width / 104,
      y: Math.round((points[first].y * (1 - blend) + points[first + 1].y * blend) / 5) * 5 + (index % 3) * 3.5,
      opacity: index % 11 === 0 ? .83 : .08 + (index % 7) * .055,
    };
  });

  return (
    <figure className="metric-chart" data-reveal="chart">
      <figcaption id={`${id}-title`}>{chart.title}</figcaption>
      <div className="metric-plot">
        <svg
          viewBox="0 0 600 324"
          role="img"
          aria-labelledby={`${id}-title`}
          aria-describedby={`${id}-description`}
          tabIndex={0}
          onPointerMove={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            const position = (event.clientX - rect.left) * 600 / rect.width;
            const index = Math.round((position - plot.x) / plot.width * (points.length - 1));
            setHovered(Math.min(points.length - 1, Math.max(0, index)));
          }}
          onPointerLeave={() => setHovered(null)}
          onFocus={() => setHovered(0)}
          onBlur={() => setHovered(null)}
          onKeyDown={(event) => {
            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
              event.preventDefault();
              const amount = event.key === 'ArrowLeft' ? -1 : 1;
              setHovered(Math.min(points.length - 1, Math.max(0, (hovered ?? 0) + amount)));
            }
            if (event.key === 'Escape') setHovered(null);
          }}
        >
          <desc id={`${id}-description`}>{chart.values.map(value => `${value}${suffix}`).join(', ')}</desc>
          <defs>
            <pattern id={`${id}-grid`} width="5.5" height="5.5" patternUnits="userSpaceOnUse">
              <rect width="2" height="2" fill="#272727" />
            </pattern>
          </defs>
          {chart.ticks.map((label, index) => {
            const y = floor - index * plot.height / (chart.ticks.length - 1);
            return <g key={label}><path d={`M${plot.x},${y}h${plot.width}`} stroke="#252525" strokeWidth=".75" /><text x="17" y={y} textAnchor="end" dominantBaseline="middle">{label}</text></g>;
          })}
          <g className="metric-data">
            <path className="metric-trace" d={outline} pathLength={1} fill="none" stroke="#d9d9d9" strokeWidth={1.25} />
            <path d={area} fill={`url(#${id}-grid)`} />
            {edgeDots.map(({ x, y, opacity }) => <rect key={x} x={x} y={y} width="2.4" height="2.4" opacity={opacity} fill="#fafafa" />)}
          </g>
          {chart.labels.map((label, index) => {
            const x = plot.x + index * plot.width / (chart.labels.length - 1);
            return <text x={x} y="319" key={label} textAnchor={index === chart.labels.length - 1 ? 'end' : 'middle'}>{label}</text>;
          })}
          {active && <g className="metric-marker" style={{ transform: `translateX(${active.x}px)` }}>
            <path d={`M0,${plot.y}V${floor}`} stroke="#737373" strokeDasharray="3 5" />
            <rect x="-3.5" y="-3.5" width="7" height="7" fill="#fafafa" style={{ transform: `translateY(${active.y}px)` }} />
          </g>}
        </svg>
        {active && <span className="metric-tooltip" style={{ left: `${Math.min(91, active.x / 6)}%`, top: `${Math.max(0, active.y / 3.24 - 12)}%` }}>{valueLabel}</span>}
      </div>
    </figure>
  );
}
