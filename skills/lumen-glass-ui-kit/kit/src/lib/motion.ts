'use client';

import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react';

export const LUMEN_EASE = 'cubic-bezier(0.22, 0.8, 0.2, 1)';
export const LUMEN_EASE_LOCAL = 'cubic-bezier(0.4, 0, 0.2, 1)';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function animateEl(
  el: Element | null | undefined,
  keyframes: Keyframe[] | PropertyIndexedKeyframes,
  duration = 410,
  easing = LUMEN_EASE
): Animation | null {
  if (!el || prefersReducedMotion() || typeof el.animate !== 'function') return null;
  try {
    return el.animate(keyframes, { duration, easing });
  } catch {
    return null;
  }
}

export function animateRoll(el: Element | null | undefined, duration = 275): void {
  animateEl(el, { translate: ['0 7px', '0 0'], opacity: [0.2, 1] }, duration);
}

export function useGlidingIndicator(
  trackRef: RefObject<HTMLElement | null>,
  activeKey: string | number
): void {
  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const update = () => {
      const active = track.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (!active) return;
      track.style.setProperty('--x', `${active.offsetLeft}px`);
      track.style.setProperty('--y', `${active.offsetTop}px`);
      track.style.setProperty('--w', `${active.offsetWidth}px`);
      track.style.setProperty('--h', `${active.offsetHeight}px`);
    };

    update();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null;
    ro?.observe(track);

    let cancelled = false;
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) update();
      });
    }

    return () => {
      cancelled = true;
      ro?.disconnect();
    };
  }, [trackRef, activeKey]);
}

export function useRollingEffect<T>(ref: RefObject<HTMLElement | null>, value: T, duration = 275): void {
  const mounted = useRef(false);
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    animateRoll(ref.current, duration);
  }, [ref, value, duration]);
}
