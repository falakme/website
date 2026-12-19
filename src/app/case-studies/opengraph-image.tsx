import { socialImage } from '../../components/social-image';
export const dynamic = 'force-static';
export const alt = "Falak — Case studies";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default function Image() { return socialImage("Case studies", "Selected work", 2); }
