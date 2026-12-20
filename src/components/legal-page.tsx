import Link from 'next/link';
import { contactEmail, contactUrl } from '../content/site';
import { legalPages } from '../content/legal';

type Page = keyof typeof legalPages;

function LegalParagraph({ text, page }: { text: string; page: Page }) {
  if (text.includes(contactEmail)) {
    const [before, after] = text.split(contactEmail);
    return <p>{before}<a href={contactUrl}>{contactEmail}</a>{after}</p>;
  }
  const term = page === 'terms' ? 'privacy policy' : 'terms and conditions';
  if (!text.includes(term) || !/our (privacy policy|terms and conditions)/i.test(text)) return <p>{text}</p>;
  const [before, after] = text.split(term, 2);
  return <p>{before}<Link href={page === 'terms' ? '/privacy' : '/terms'}>{term}</Link>{after}</p>;
}

export function LegalPage({ page }: { page: Page }) {
  const { title, sections } = legalPages[page];
  return (
    <div className="frame framed-content legal-layout grid-thirds">
      <aside className="legal-toc">
        <nav aria-label="Table of contents" data-load="stagger">
          <h2>Content</h2>
          {sections.map(({ id, label }, index) => <a href={`#${id}`} key={id}><span>{index + 1}.</span>{label}</a>)}
        </nav>
      </aside>
      <article className="legal-content">
        <header><h1 data-load="rise">{title}</h1></header>
        <div className="legal-sections">
          <p>Last updated <time dateTime="2026-12-20">20 December 2026</time></p>
          {sections.map(({ id, title: heading, paragraphs }) => (
            <section className="legal-chapter" key={id} id={id} data-reveal="stagger">
              <h2>{heading}</h2>
              {paragraphs.map((paragraph, index) => <LegalParagraph key={index} text={paragraph} page={page} />)}
            </section>
          ))}
        </div>
      </article>
    </div>
  );
}
