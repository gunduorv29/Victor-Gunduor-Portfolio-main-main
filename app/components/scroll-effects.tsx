'use client';

import { useEffect } from 'react';

const REVEAL_SELECTOR = [
  'main section .title',
  'main section .lead',
  '#top figure',
  '#top .hero-note',
  '#about .about-copy > p',
  '#about .journey-timeline > li',
  '.work-article',
  '.mini-card',
  '.flow-steps > li',
  '#ghonsi-proof .wrap > div',
  '#ghonsi-proof .bullets > li',
  '.approach-card',
  '#writing .record-grid > div',
  '#skills .record-grid > div',
  '#contact .contact-links > li',
  '#contact-form',
  '.site-footer .wrap > *'
].join(',');

export default function ScrollEffects() {
  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const targets = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
    const groups = new Map<HTMLElement, HTMLElement[]>();

    targets.forEach((element) => {
      element.classList.add('reveal');
      const parent = element.parentElement;
      if (!parent) return;
      const list = groups.get(parent) ?? [];
      list.push(element);
      groups.set(parent, list);
    });

    groups.forEach((list) => {
      if (list.length < 2) return;
      list.forEach((element, index) => {
        element.style.setProperty('--reveal-delay', `${Math.min(index * 70, 420)}ms`);
      });
    });

    let revealObserver: IntersectionObserver | undefined;
    if (reduceMotion.matches || !('IntersectionObserver' in window)) {
      targets.forEach((element) => element.classList.add('is-inview'));
    } else {
      root.classList.add('reveal-ready');
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-inview');
            revealObserver?.unobserve(entry.target);
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
      );

      targets.forEach((element) => revealObserver?.observe(element));
    }

    const tilt = document.querySelector<HTMLElement>('[data-tilt]');
    let tiltFrame: number | null = null;

    const onPointerMove = (event: PointerEvent) => {
      if (!tilt || tiltFrame !== null) return;
      tiltFrame = window.requestAnimationFrame(() => {
        const rect = tilt.getBoundingClientRect();
        const x = (event.clientX - rect.left) / Math.max(rect.width, 1);
        const y = (event.clientY - rect.top) / Math.max(rect.height, 1);
        tilt.style.setProperty('--tilt-x', `${((y - 0.5) * -9).toFixed(2)}deg`);
        tilt.style.setProperty('--tilt-y', `${((x - 0.5) * 11).toFixed(2)}deg`);
        tilt.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
        tilt.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
        tiltFrame = null;
      });
    };

    const onPointerLeave = () => {
      if (!tilt) return;
      tilt.style.setProperty('--tilt-x', '0deg');
      tilt.style.setProperty('--tilt-y', '0deg');
      tilt.style.setProperty('--mx', '50%');
      tilt.style.setProperty('--my', '50%');
    };

    if (tilt && finePointer.matches && !reduceMotion.matches) {
      tilt.addEventListener('pointermove', onPointerMove);
      tilt.addEventListener('pointerleave', onPointerLeave);
    }

    const timeline = document.querySelector<HTMLElement>('.journey-timeline');
    let ticking = false;

    const syncTimeline = () => {
      if (timeline) {
        const rect = timeline.getBoundingClientRect();
        const reach = window.innerHeight * 0.8;
        const fill = Math.min(1, Math.max(0, (reach - rect.top) / Math.max(rect.height, 1))) * 100;
        timeline.style.setProperty('--timeline-progress', `${fill.toFixed(2)}%`);
      }
      ticking = false;
    };

    const requestTimelineSync = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(syncTimeline);
    };

    if (timeline) {
      syncTimeline();
      window.addEventListener('scroll', requestTimelineSync, { passive: true });
      window.addEventListener('resize', requestTimelineSync);
      window.addEventListener('load', requestTimelineSync);
    }

    return () => {
      revealObserver?.disconnect();
      if (tilt) {
        tilt.removeEventListener('pointermove', onPointerMove);
        tilt.removeEventListener('pointerleave', onPointerLeave);
      }
      if (timeline) {
        window.removeEventListener('scroll', requestTimelineSync);
        window.removeEventListener('resize', requestTimelineSync);
        window.removeEventListener('load', requestTimelineSync);
      }
      if (tiltFrame !== null) window.cancelAnimationFrame(tiltFrame);
      root.classList.remove('reveal-ready');
    };
  }, []);

  return null;
}
