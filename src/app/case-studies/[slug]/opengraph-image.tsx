import { socialImage } from '../../../components/social-image';
import { caseStudies } from '../../../content/cases';
export const dynamic = 'force-static';
export const alt = 'Falak — Case study';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export function generateStaticParams() { return caseStudies.map(({slug})=>({slug})); }
export default async function Image({params}: {params: Promise<{slug:string}>}) { const {slug}=await params; const i=caseStudies.findIndex(s=>s.slug===slug); return socialImage(caseStudies[i]?.company ? caseStudies[i].company+' case study' : 'Case study','Selected work',i+5); }
