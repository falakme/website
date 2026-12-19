function hasLocalScroll(event: WheelEvent) {
  for (const target of event.composedPath()) {
    if (target === document.body) break;
    if (!(target instanceof HTMLElement)) continue;
    if (target.matches('dialog[open]')) return true;
    if (target.scrollHeight <= target.clientHeight + 1) continue;
    const overflow = getComputedStyle(target).overflowY;
    if (overflow === 'auto' || overflow === 'scroll') return true;
  }
  return false;
}

export function setupSafariScroll() {
  if (navigator.vendor !== 'Apple Computer, Inc.' || !navigator.userAgent.includes('Safari/')) {
    return () => {};
  }

  const scroller = document.scrollingElement ?? document.documentElement;

  const preference = window.matchMedia('(prefers-reduced-motion: no-preference) and (any-pointer: fine)');
  const root = document.documentElement;
  root.setAttribute('data-safari', '');

  let frame = 0;
  let lastTime = 0;
  let position = window.scrollY;
  let target = position;
  let lastApplied = position;
  let direction = 0;

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
  }

  function step(time: number) {
    if (Math.abs(window.scrollY - lastApplied) > 3) {
      stop();
      return;
    }

    const elapsed = Math.max(0, Math.min(time - lastTime, 24));
    const blend = 1 - Math.exp(-elapsed / 64);
    const remaining = target - position;
    const finished = Math.abs(remaining) < 1;
    const distance = Math.min(Math.abs(remaining) * blend, elapsed * .95);
    position = finished ? target : position + Math.sign(remaining) * distance;
    lastTime = time;
    window.scrollTo({ top: position, behavior: 'instant' });
    lastApplied = window.scrollY;
    frame = finished ? 0 : requestAnimationFrame(step);
  }

  function onWheel(event: WheelEvent) {
    const units = event.deltaMode;
    if (!event.cancelable || event.defaultPrevented ||
        event.ctrlKey || event.metaKey || event.altKey || event.shiftKey ||
        Math.abs(event.deltaY) <= Math.abs(event.deltaX) || hasLocalScroll(event)) {
      stop();
      return;
    }

    const current = window.scrollY;
    const maximum = scroller.scrollHeight - scroller.clientHeight;
    const delta = event.deltaY * (units === WheelEvent.DOM_DELTA_LINE ? 16 : units === WheelEvent.DOM_DELTA_PAGE ? window.innerHeight : 1);
    const nextDirection = Math.sign(delta);
    if ((current <= 0 && nextDirection < 0) || (current >= maximum && nextDirection > 0)) {
      stop();
      return;
    }

    event.preventDefault();
    if (!frame || Math.abs(current - lastApplied) > 3) {
      position = target = lastApplied = current;
      lastTime = performance.now();
    } else if (direction !== nextDirection) {
      target = current;
    }
    direction = nextDirection;

    // Limit the distance queued by a wheel burst so reversing direction stays responsive.
    const lead = Math.min(240, window.innerHeight * .28);
    const travel = Math.min(Math.abs(delta) * .78, 144) * direction;
    target = Math.max(0, current - lead, Math.min(maximum, current + lead, target + travel));
    if (!frame) frame = requestAnimationFrame(step);
  }

  function updatePreference() {
    stop();
    window.removeEventListener('wheel', onWheel);
    if (preference.matches) window.addEventListener('wheel', onWheel, { passive: false });
  }

  updatePreference();
  preference.addEventListener('change', updatePreference);
  window.addEventListener('pointerdown', stop);
  window.addEventListener('keydown', stop);
  window.addEventListener('hashchange', stop);
  window.addEventListener('blur', stop);

  return () => {
    stop();
    preference.removeEventListener('change', updatePreference);
    window.removeEventListener('wheel', onWheel);
    window.removeEventListener('pointerdown', stop);
    window.removeEventListener('keydown', stop);
    window.removeEventListener('hashchange', stop);
    window.removeEventListener('blur', stop);
    root.removeAttribute('data-safari');
  };
}
