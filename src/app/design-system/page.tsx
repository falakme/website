import type { Metadata } from 'next';
import { DesignContent } from '../../components/design-content';
import { DesignNavigation } from '../../components/design-navigation';
import { designSections } from '../../content/design';
import { showTestimonials } from '../../content/site';
import './design.css';

export const metadata: Metadata = { title: 'Design System' };

export default function DesignSystemPage() {
  const visibleSections = designSections.map((section) => ({
    ...section,
    blocks: section.blocks.map((block, index) => ({ block, index })).filter(({ block }) => (
      showTestimonials || !(
        (block.kind === 'example' && block.example.startsWith('review')) ||
        (block.kind === 'type' && block.title.startsWith('Quote ·'))
      )
    )),
  }));
  const sections = visibleSections.map(({ id, title }) => ({ id, title }));
  const examples = visibleSections.flatMap(({ id, title, blocks }) => blocks.flatMap(({ block, index }) => {
    const heading = 'title' in block ? [block.title] : [];
    const paragraphs = 'paragraphs' in block ? block.paragraphs : [];
    const copy = 'copy' in block ? block.copy.map(({ text }) => text) : [];
    const table = 'rows' in block ? block.rows.map((row) => row.join(' ')) : [];
    const sample = 'sample' in block ? [block.sample] : [];
    return [...heading, ...paragraphs, ...copy, ...table, ...sample].filter(Boolean)
      .map((text) => ({ id: `${id}-${index}`, text, section: title }));
  }));

  return (
    <div className="design-system frame framed-content">
      <DesignNavigation sections={sections} items={examples} />
      <div className="design-main">
        {visibleSections.map(({ id, blocks }) => <section id={id} key={id}>
          {blocks.map(({ block, index }) => <DesignContent key={index} block={block} id={`${id}-${index}`} first={id === 'introduction' && index === 0} />)}
        </section>)}
      </div>
    </div>
  );
}
