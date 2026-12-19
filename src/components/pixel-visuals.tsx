'use client';

import { useEffect, useRef } from 'react';
import { createNetworkScene, createPlantScene } from './botanical-scenes';
import { noise, point, type Surface } from './pixel-surface';

type Mode = 'hero' | 'bonsai' | 'plant' | 'error';
type Ripple = { x: number; y: number; age: number };

const openingDelay = .28;
const openingTravel = 1;
const openingEnd = openingDelay + openingTravel + .78;

function drawHero({ ctx, w, h, t, elapsed }: Surface, opening: boolean, ripple?: Ripple) {
  const sweepTime = opening ? elapsed - openingDelay : Infinity;
  if (sweepTime < 0 && !ripple) return;

  const step = w < 500 ? 8 : 7.7;
  const columns = Math.ceil(w / step);
  const rows = Math.ceil(h / step);
  const center = w / 2;
  const ambientSweep = (t * 64) % (h + 220) - 110;
  const openingInProgress = opening && elapsed < openingEnd;
  for (let j = 0; j < rows; j++) {
    const y = j * step + 3;
    const rowTime = sweepTime - y / h * openingTravel;
    if (openingInProgress && rowTime < -.1 && !ripple) continue;

    for (let i = 0; i < columns; i++) {
      const x = i * step + 3;
      const n = noise(i, j);
      const xDistance = (x - center) / (w * (w < 500 ? .47 : .31));
      const yDistance = (y - h * .48) / (h * .47);
      const vignette = Math.min(1, Math.max(.014, (Math.hypot(xDistance, yDistance) - .69) * 2.8));
      const fade = Math.max(0, 1 - (y / h) ** 2.8);
      const cloud = .68 + .32 * Math.sin(x / 88 + y / 33 + Math.sin(x / 61) * 2);
      const glint = .74 + .26 * Math.sin(t * 1.7 + n * 49 + i * .11);
      const bright = n > .935 - cloud * .075;
      const light = bright ? (.23 + n ** 9 * .81) * glint : .055 + .25 * n ** 7 * cloud;
      const sweep = t > 0 ? Math.max(0, 1 - Math.abs(y + 55 * Math.sin(x / 155) - ambientSweep) / 44) : 0;
      const ambient = light * vignette * fade + sweep * n ** 3 * vignette * fade * .19;
      let energy = ambient;
      let glow = 0;
      if (openingInProgress) {
        const pixelTime = Math.max(0, rowTime + (n - .5) * .15 + .018 * Math.sin(x / 63));
        const ignition = Math.min(1, pixelTime / .14);
        const trail = 1 - Math.min(1, Math.max(0, (pixelTime - .14) / .5)) ** .88;
        glow = ignition * trail;
        // The leading edge lights the whole grid before the center darkens back to its idle state.
        const edgeFade = 1 - .26 * (y / h) ** 10;
        energy = ambient * Math.min(1, pixelTime / .3) + glow * (.13 + .83 * n ** 1.8) * edgeFade;
      }
      if (ripple) {
        const distance = Math.hypot(x - ripple.x, y - ripple.y);
        const ring = Math.max(0, 1 - Math.abs(distance - ripple.age * 360) / 34);
        energy += ring * (1 - ripple.age / 1.55) * (.24 + n * .7);
      }
      point(ctx, x, y, (bright ? 3.4 : 2.6) + .65 * glow, energy);
      if (!openingInProgress && n > .995 && w < 500 && vignette > .35) {
        point(ctx, x - 1, y + 1, 5, light * .4 * fade);
        point(ctx, x + 1, y - 1, 1, light * .48 * fade);
      }
    }
  }
}

type Node = { x: number; y: number; title?: string; detail?: string; group?: number };
type Branch = { start: Node; end: Node; spread: number };

function branchPixels({ ctx, w, h, t }: Surface, branch: Branch, index: number, light: number) {
  const { start, end, spread } = branch;
  const distance = Math.hypot((end.x - start.x) * w, (end.y - start.y) * h);
  const steps = Math.ceil(distance / 3);
  const pixel = w < 400 ? 4 : 5.5;
  for (let i = 0; i <= steps; i++) {
    const progress = i / steps;
    const x = (start.x + (end.x - start.x) * progress) * w;
    const y = (start.y + (end.y - start.y) * progress) * h;
    const curl = Math.sin(progress * Math.PI) ** 1.3;
    const fleck = noise(i, index);
    const offset = (fleck - .5) * spread * w * curl;
    const gleam = 1 - Math.min(1, Math.abs((t * .14 + index * .09) % 1 - progress) * 9);
    point(ctx, Math.round((x + offset) / pixel) * pixel, Math.round((y + offset * .43) / pixel) * pixel, pixel * .54, light * (.1 + fleck * .62 + gleam * .4) * (.7 + curl * .3));
  }
}

function drawError(surface: Surface) {
  const { ctx, w, h, t } = surface;
  const start: Node = { x:.03, y:1 };
  const end: Node = { x:.96, y:.08 };
  const junction: Node = { x:.52, y:.60 };
  const branches = [
    { start, end: junction, spread:.14 },
    { start: junction, end, spread:.15 },
    { start: { x:.19,y:.83 }, end:{ x:.13,y:.62 }, spread:.04 },
    { start: { x:.22,y:.80 }, end:{ x:.19,y:.55 }, spread:.035 },
    { start: { x:.31,y:.73 }, end:{ x:.20,y:.76 }, spread:.04 },
    { start: { x:.35,y:.71 }, end:{ x:.33,y:.86 }, spread:.05 },
    { start: { x:.44,y:.67 }, end:{ x:.51,y:.94 }, spread:.048 },
    { start: { x:.60,y:.49 }, end:{ x:.56,y:.29 }, spread:.055 },
    { start: { x:.66,y:.42 }, end:{ x:.68,y:.36 }, spread:.035 },
    { start: { x:.68,y:.43 }, end:{ x:.94,y:.35 }, spread:.04 },
  ];
  branches.forEach((branch, i) => branchPixels(surface, branch, i, .36));
  for (const [i, branch] of branches.slice(2, 9).entries()) {
    const radius = Math.max(12, Math.min(32, w * .027)) * (.72 + noise(i, 10) * .3);
    for (let dx = -radius; dx <= radius; dx += 5) {
      for (let dy = -radius; dy <= radius; dy += 5) {
        const lobe = Math.hypot(dx, dy) / radius;
        if (lobe < 1 && lobe > .30 && noise(dx, dy) < .94) {
          point(ctx, branch.end.x * w + dx, branch.end.y * h + dy, 2.7, .35 + .63 * noise(dx + i, dy) * (.8 + .2 * Math.sin(t)));
        }
      }
    }
  }
}

export function PixelVisual({ mode, active = 0, opening = false }: { mode: Mode; active?: number; opening?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const activeLayer = useRef(active);
  const repaint = useRef<(() => void) | null>(null);
  useEffect(() => {
    activeLayer.current = active;
    repaint.current?.();
  }, [active]);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const network = mode === 'bonsai' ? createNetworkScene() : undefined;
    const plant = mode === 'plant' ? createPlantScene() : undefined;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let visible = true;
    let lastPaint = 0;
    let enteredAt = 0;
    let w = 0;
    let h = 0;
    let ripple: { x: number; y: number; start: number } | undefined;
    const canvasSurface = canvas.parentElement?.closest<HTMLElement>('.hero') ?? canvas.parentElement;
    function startRipple(event: PointerEvent) {
      if (!canvas || reducedMotion.matches) return;
      if (event.target instanceof Element && event.target.closest('a, button')) return;
      const bounds = canvas.getBoundingClientRect();
      ripple = { x: event.clientX - bounds.left, y: event.clientY - bounds.top, start: performance.now() };
    }
    function paint(time: number) {
      if (!ctx || !w || !h) return;
      ctx.clearRect(0, 0, w, h);
      const surface = {
        ctx, w, h,
        t: reducedMotion.matches ? 0 : time / 1000,
        elapsed: reducedMotion.matches ? 4 : Math.max(0, (time - (enteredAt || time)) / 1000),
      };
      if (mode === 'hero') {
        const age = ripple ? Math.max(0, (time - ripple.start) / 1000) : 0;
        if (age > 1.55) ripple = undefined;
        drawHero(surface, opening, ripple && !reducedMotion.matches ? { x: ripple.x, y: ripple.y, age } : undefined);
      }
      network?.(surface, activeLayer.current);
      plant?.(surface);
      if (mode === 'error') drawError(surface);
    }
    function tick(time: number) {
      const elapsed = (time - enteredAt) / 1000;
      const interval = opening && elapsed >= openingDelay && elapsed < openingEnd ? 15 : network || plant ? 30 : 47;
      if (time - lastPaint > interval) {
        paint(time);
        lastPaint = time;
      }
      if (visible && !reducedMotion.matches) frame = requestAnimationFrame(tick);
    }
    function resize() {
      if (!canvas || !ctx) return;
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      const deviceScale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * deviceScale);
      canvas.height = Math.round(h * deviceScale);
      ctx.setTransform(deviceScale, 0, 0, deviceScale, 0, 0);
      paint(performance.now());
    }
    function schedule() {
      cancelAnimationFrame(frame);
      if (!visible) return;
      if (reducedMotion.matches) paint(0);
      else frame = requestAnimationFrame(tick);
    }
    const resizeObserver = new ResizeObserver(resize);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !enteredAt) enteredAt = performance.now();
      schedule();
    });
    resizeObserver.observe(canvas);
    intersectionObserver.observe(canvas);
    reducedMotion.addEventListener('change', schedule);
    if (mode === 'hero') canvasSurface?.addEventListener('pointerdown', startRipple);
    repaint.current = () => {
      if (reducedMotion.matches) paint(0);
    };
    resize();
    return () => {
      repaint.current = null;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      reducedMotion.removeEventListener('change', schedule);
      if (mode === 'hero') canvasSurface?.removeEventListener('pointerdown', startRipple);
    };
  }, [mode, opening]);

  return <canvas className={`pixel-visual pixel-visual--${mode}`} ref={ref} aria-hidden="true" />;
}
