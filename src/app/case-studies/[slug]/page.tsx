import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import { CaseSummary, CopyUrl, MetricChart } from '../../../components/case-interactive';
import { ReviewQuote } from '../../../components/home-interactive';
import { ContactPanel } from '../../../components/site-sections';
import { Band, Media } from '../../../components/ui';
import { caseStudies } from '../../../content/cases';
import { showTestimonials } from '../../../content/site';

type Route = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Route): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  return study ? { title: `${study.company} Case Study`, description: study.summary } : {};
}

export default async function CaseStudyPage({ params }: Route) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) notFound();

  return (
    <div className="frame framed-content case-detail">
      <section className="case-hero">
        <div className="case-hero-copy grid-thirds" data-load="stagger">
          <Link className="case-back" href="/case-studies"><span><ChevronLeft size={16} /></span>All cases</Link>
          <h1 className="side-title">{study.title}</h1>
          <CopyUrl />
        </div>
        <div className="case-hero-art" data-load="zoom" data-reactive><Media name={`hero-${slug}`} eager /></div>
      </section>
      <Band pattern="zigzag" />
      <div className="case-body grid-thirds">
        <aside className="case-facts" aria-label={`About ${study.company}`}>
          <div>
            <dl data-reveal="stagger">
              <div><dt>About</dt><dd><Link href={`/case-studies/${slug}`}>{study.company}</Link>{study.about.slice(study.company.length)}</dd></div>
              {study.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
          </div>
        </aside>
        <article className="case-article">
          <CaseSummary summary={study.summary} />
          {study.sections.map(({ title, paragraphs, chart }, index) => (
            <section className="case-chapter" key={title} data-reveal="stagger">
              <h2>{title}</h2>
              {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {showTestimonials && index === 0 && <ReviewQuote {...study.quote} variant="case-quote" />}
              {chart && <MetricChart chart={study.chart} />}
            </section>
          ))}
        </article>
      </div>
      <Band pattern="zigzag" />
      <ContactPanel />
    </div>
  );
}
