import type { ReactNode } from 'react';
import { Map } from 'lucide-react';
import Link from 'next/link';
import { caseStudies } from '../content/cases';
import type { DesignBlock } from '../content/design';
import { reviews } from '../content/home';
import { AnnouncementPill } from './home-art';
import { FaqItems, Pricing, ReviewQuote } from './home-interactive';
import { MetricChart } from './case-interactive';
import { PixelVisual } from './pixel-visuals';
import { Action, Band, Media } from './ui';
import { DesignCode } from './design-navigation';

const typography = [
  ['Heading 1 Small', 'heading-small'],
  ['Heading 1', 'heading'],
  ['Heading 2 Extra Small', 'heading-extra-small'],
  ['Heading 2 Small', 'side-heading'],
  ['Heading 2', 'heading-small'],
  ['Heading 3', 'heading-three'],
  ['Body Large', 'body-large'],
  ['Body Medium', 'body-medium'],
  ['Body Regular', 'body-regular'],
  ['List Item', 'list-item'],
  ['Label', 'label'],
  ['Caption', 'caption'],
  ['Mono', 'mono'],
  ['Quote', 'quote'],
  ['Price', 'price'],
  ['Card Title', 'card-title'],
  ['Footer link', 'footer'],
];

function DesignText({ text, intro = false }: { text: string; intro?: boolean }) {
  const links: Record<string, string> = intro ? {
    'text styles': '#typography', links: '#links', 'color styles': '#colors', 'layout & spacing': '#layout',
    components: '#components',
  } : {};
  const parts = text.split(/(text styles|color styles|layout & spacing|components|links|\/design-system)/g);
  return <>{parts.map((part, index) => {
    if (part === '/design-system') return <code key={index}>{part}</code>;
    const url = links[part];
    return url ? <a key={index} href={url}>{part}</a> : part;
  })}</>;
}

function TypeSample({ block }: { block: Extract<DesignBlock, { kind: 'type' }> }) {
  const className = typography.find(([label]) => block.title.startsWith(label))?.[1] ?? 'body-regular';
  let sample: ReactNode = block.sample;

  if (block.title === 'Inline link') sample = <>Read our <Link href="/privacy">privacy policy</Link> for more details.</>;
  if (block.title === 'Footer link') sample = <>©2026, Created by <a href="https://bluestar.supply/">Bluestar Supply</a>.</>;
  if (className === 'side-heading') sample = <>Questions?<br />Answered.</>;

  return (
    <div className="design-typeset">
      <div><p>{block.title}</p>{block.paragraphs.map((text) => <p className="muted" key={text}>{text}</p>)}</div>
      <div className={`design-sample design-sample--${className}`}>{sample}</div>
    </div>
  );
}

function Example({ block }: { block: Extract<DesignBlock, { kind: 'example' }> }) {
  if (block.example === 'pricing') return <div className="design-pricing"><Pricing /></div>;
  if (block.example === 'bands' || block.example === 'corners' || block.example === 'guides') {
    return block.paragraphs.map((label, index) => (
      <div className="design-example" key={label}>
        <p>{label}</p>
        <div className={`design-pattern ${block.example === 'guides' ? 'grid-thirds' : ''}`}>
          {block.example !== 'guides' && <Band pattern={index === 2 ? 'diagonal' : index === 3 ? 'zigzag' : 'empty'} />}
        </div>
      </div>
    ));
  }

  let example: ReactNode;
  switch (block.example) {
    case 'buttons':
      example = <div className="actions"><Action href="#components">Light</Action><Action href="#components">Soft</Action><Action href="#components" variant="dark">Dark</Action><Action href="#components" variant="outline">Subtle</Action></div>;
      break;
    case 'button-sizes':
      example = <div className="actions"><Action href="#components" size="large">Large</Action><Action href="#components">Medium</Action><Action href="#components" size="small">Small</Action></div>;
      break;
    case 'button-pair':
      example = <div className="actions"><Action href="#components">Light first</Action><Action href="#components" variant="dark">Dark second</Action></div>;
      break;
    case 'announcement':
      example = <AnnouncementPill />;
      break;
    case 'cases':
      example = <div className="design-case-examples">{['coreos', 'horizon'].map((slug) => <Link className="case-card" href={`/case-studies/${slug}`} key={slug}><Media name={`outline-${slug}`} className="case-card-art" /><span>{slug === 'coreos' ? 'CoreOS' : 'Horizon'}</span></Link>)}</div>;
      break;
    case 'faq':
      example = <FaqItems single />;
      break;
    case 'review':
    case 'review-case':
    case 'review-center':
    case 'review-phone':
      example = <ReviewQuote {...reviews[2]} variant={block.example === 'review-case' ? 'case-quote' : block.example} />;
      break;
    case 'chart':
      example = <MetricChart chart={caseStudies.find((study) => study.slug === 'coreos')!.chart} />;
      break;
    case 'feature':
      example = <details className="design-feature"><summary><Map size={16} />Opportunity map of AI use cases</summary><p>Every task where AI could help, ranked by impact and effort.</p></details>;
      break;
    case 'grid':
      example = <div className="design-visual"><PixelVisual mode="hero" /></div>;
      break;
    case 'plant':
      example = <div className="design-visual"><PixelVisual mode="plant" /></div>;
      break;
    case 'branch':
      example = <div className="design-visual"><PixelVisual mode="error" /></div>;
      break;
  }

  return <div className="design-example"><p>{block.title}</p><div className="design-example-content">{example}</div></div>;
}

export function DesignContent({ block, id, first }: { block: DesignBlock; id: string; first: boolean }) {
  switch (block.kind) {
    case 'intro': {
      const Heading = first ? 'h1' : 'h2';
      return <div className="design-copy design-intro" id={id} data-load={first ? 'stagger' : undefined} data-reveal={first ? undefined : 'stagger'}><Heading>{block.title}</Heading>{block.paragraphs.map((text) => <p key={text}><DesignText text={text} intro={first} /></p>)}</div>;
    }
    case 'text':
      return <div className="design-copy" id={id} data-reveal="stagger">
        {block.title && <h3>{block.title}</h3>}
        {block.copy.map(({ text, bullet }, index) => text.startsWith('/design-system Create')
          ? <DesignCode code={text} key={index} />
          : <p key={index} className={bullet ? 'design-bullet' : undefined}><DesignText text={text} /></p>
        )}
      </div>;
    case 'type':
      return <div id={id} data-reveal="up"><TypeSample block={block} /></div>;
    case 'color': {
      const color = block.title.match(/#[a-fA-F0-9]{6}/)?.[0] ?? '#000';
      return <figure className="design-color" id={id} data-reveal="stagger" data-reactive><div style={{ backgroundColor: color }} /><figcaption><p>{block.title}</p>{block.paragraphs.map((text) => <p key={text} className="muted">{text}</p>)}</figcaption></figure>;
    }
    case 'table':
      return <div className="design-table" id={id} data-reveal="up"><table>
        <thead><tr>{block.rows[0].map((cell, index) => <th key={index} scope="col">{cell}</th>)}</tr></thead>
        <tbody>{block.rows.slice(1).map((row, index) => <tr key={index}>{row.map((cell, column) => <td key={column}>{cell}</td>)}</tr>)}</tbody>
      </table></div>;
    case 'example':
      return <div id={id} data-reveal={block.example === 'pricing' ? undefined : 'up'}><Example block={block} /></div>;
  }
}
