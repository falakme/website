import { PixelVisual } from '../components/pixel-visuals';
import { Action } from '../components/ui';
import { bookingUrl } from '../content/site';

export default function NotFound() {
  return (
    <section className="frame framed-content error-page grid-thirds" aria-labelledby="error-title">
      <div className="error-art"><PixelVisual mode="error" /></div>
      <div className="error-content" data-load="stagger">
        <h1 id="error-title">404</h1>
        <p>This page doesn&apos;t exist.</p>
        <div className="actions">
          <Action href="/" size="large">Back home</Action>
          <Action href={bookingUrl} variant="dark" size="large">Let us know</Action>
        </div>
      </div>
    </section>
  );
}
