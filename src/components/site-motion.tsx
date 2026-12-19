'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { setupSafariScroll } from './safari-scroll';

const reactiveSelector = '[data-reactive]';

export function SiteMotion() {
  const path = usePathname();
  const progressBar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cleanupSafariScroll = setupSafariScroll();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    let stop = () => {};

    function setup() {
      stop();
      if (reduced.matches) return;

      const targets = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
      const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const element = entry.target as HTMLElement;
          element.dataset.revealState = 'entered';
          observer.unobserve(element);
        }
      }, { threshold: 0.03 });

      for (const target of targets) {
        const box = target.getBoundingClientRect();
        if (box.top >= window.innerHeight) {
          target.dataset.revealState = 'pending';
          observer.observe(target);
        } else {
          target.dataset.revealState = 'shown';
        }
      }

      const animatedArtwork = document.querySelectorAll<HTMLElement>('[data-process-visual], [data-security-visual]');
      const artworkObserver = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          const art = entry.target as HTMLElement;
          const running = entry.isIntersecting && entry.intersectionRatio >= .2;
          art.toggleAttribute('data-animation-running', running);
          if (running) art.setAttribute('data-animation-started', '');
        }
      }, { threshold: .2 });
      for (const art of animatedArtwork) {
        art.setAttribute('data-animation-ready', '');
        artworkObserver.observe(art);
      }

      const bar = progressBar.current;
      let scrollFrame = 0;
      const updateProgress = () => {
        scrollFrame = 0;
        const distance = document.documentElement.scrollHeight - window.innerHeight;
        const progress = distance > 0 ? Math.max(0, Math.min(1, window.scrollY / distance)) : 0;
        bar?.style.setProperty('--reading-position', String(progress));
      };
      const onScroll = () => {
        if (!scrollFrame) scrollFrame = requestAnimationFrame(updateProgress);
      };
      const resizeObserver = new ResizeObserver(onScroll);
      resizeObserver.observe(document.body);
      window.addEventListener('scroll', onScroll, { passive: true });
      updateProgress();

      let hovered: HTMLElement | null = null;
      let control: HTMLElement | null = null;
      let pointerFrame = 0;
      let x = 0;
      let y = 0;

      function clearArtwork() {
        if (!hovered) return;
        hovered.removeAttribute('data-pointer-over');
        hovered.style.removeProperty('--pointer-x');
        hovered.style.removeProperty('--pointer-y');
        hovered.style.removeProperty('--tilt-x');
        hovered.style.removeProperty('--tilt-y');
        hovered = null;
      }

      function clearControl() {
        control?.style.removeProperty('--control-x');
        control?.style.removeProperty('--control-y');
        control = null;
      }

      function resetHover() {
        clearArtwork();
        clearControl();
      }

      function locate(element: HTMLElement) {
        const { left, top, width, height } = element.getBoundingClientRect();
        return {
          across: Math.min(1, Math.max(0, (x - left) / Math.max(width, 1))),
          down: Math.min(1, Math.max(0, (y - top) / Math.max(height, 1))),
        };
      }

      function paintPointer() {
        pointerFrame = 0;
        if (hovered) {
          const { across, down } = locate(hovered);
          hovered.style.setProperty('--pointer-x', `${across * 100}%`);
          hovered.style.setProperty('--pointer-y', `${down * 100}%`);
          hovered.style.setProperty('--tilt-x', `${(0.5 - down) * 6}deg`);
          hovered.style.setProperty('--tilt-y', `${(across - 0.5) * 6}deg`);
          hovered.setAttribute('data-pointer-over', '');
        }
        if (control) {
          const { across, down } = locate(control);
          control.style.setProperty('--control-x', `${across * 100}%`);
          control.style.setProperty('--control-y', `${down * 100}%`);
        }
      }

      function onPointerMove(event: PointerEvent) {
        if (!finePointer.matches || event.pointerType !== 'mouse' || !(event.target instanceof Element)) return;
        const nextArtwork = event.target.closest<HTMLElement>(reactiveSelector);
        const nextControl = event.target.closest<HTMLElement>('[data-control]');
        if (nextArtwork !== hovered) {
          clearArtwork();
          hovered = nextArtwork;
        }
        if (nextControl !== control) {
          clearControl();
          control = nextControl;
        }
        if (!hovered && !control) return;
        x = event.clientX;
        y = event.clientY;
        if (!pointerFrame) pointerFrame = requestAnimationFrame(paintPointer);
      }

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', resetHover);
      window.addEventListener('blur', resetHover);

      stop = () => {
        observer.disconnect();
        artworkObserver.disconnect();
        for (const art of animatedArtwork) {
          art.removeAttribute('data-animation-ready');
          art.removeAttribute('data-animation-running');
          art.removeAttribute('data-animation-started');
        }
        resizeObserver.disconnect();
        cancelAnimationFrame(scrollFrame);
        cancelAnimationFrame(pointerFrame);
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('pointermove', onPointerMove);
        document.documentElement.removeEventListener('pointerleave', resetHover);
        window.removeEventListener('blur', resetHover);
        resetHover();
        for (const target of targets) target.removeAttribute('data-reveal-state');
      };
    }

    setup();
    reduced.addEventListener('change', setup);
    return () => {
      stop();
      cleanupSafariScroll();
      reduced.removeEventListener('change', setup);
    };
  }, [path]);

  return <div aria-hidden="true" className="reading-progress" ref={progressBar} />;
}
