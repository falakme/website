import { socialImage } from '../components/social-image';
export const dynamic = 'force-static';
export const alt = "Falak — We build agents that run your business.";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default function Image() { return socialImage("We build agents that run your business.", "AI agency", 1); }
