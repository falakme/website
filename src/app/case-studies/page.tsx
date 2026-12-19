import type { Metadata } from 'next';
import { CaseGrid, ContactPanel } from '../../components/site-sections';
import { Band } from '../../components/ui';

export const metadata: Metadata = { title: 'Case Studies' };

export default function CaseStudies() {
  return (
    <div className="frame framed-content">
      <section className="case-index" aria-label="Case studies">
        <CaseGrid />
        <Band pattern="zigzag" />
      </section>
      <ContactPanel />
    </div>
  );
}
