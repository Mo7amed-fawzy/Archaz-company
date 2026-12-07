'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { useReveal } from './motion-reveal';

export function ProjectMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const preference = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let frame = 0;
    let x = 0;
    let y = 0;

    function reset() {
      cancelAnimationFrame(frame);
      frame = 0;
      node?.removeAttribute('data-pointer');
      for (const property of ['--tilt-x', '--tilt-y', '--pointer-x', '--pointer-y']) node?.style.removeProperty(property);
    }

    function paint() {
      frame = 0;
      if (!node) return;
      const bounds = node.getBoundingClientRect();
      const relativeX = Math.min(1, Math.max(0, (x - bounds.left) / bounds.width));
      const relativeY = Math.min(1, Math.max(0, (y - bounds.top) / bounds.height));
      node.dataset.pointer = 'active';
      node.style.setProperty('--tilt-x', `${(0.5 - relativeY) * 5}deg`);
      node.style.setProperty('--tilt-y', `${(relativeX - 0.5) * 5}deg`);
      node.style.setProperty('--pointer-x', `${relativeX * 100}%`);
      node.style.setProperty('--pointer-y', `${relativeY * 100}%`);
    }

    function move(event: PointerEvent) {
      if (!preference.matches || event.pointerType !== 'mouse') return;
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    }

    node.addEventListener('pointermove', move, { passive: true });
    node.addEventListener('pointerleave', reset);
    node.addEventListener('pointercancel', reset);
    preference.addEventListener('change', reset);
    return () => {
      reset();
      node.removeEventListener('pointermove', move);
      node.removeEventListener('pointerleave', reset);
      node.removeEventListener('pointercancel', reset);
      preference.removeEventListener('change', reset);
    };
  }, []);

  return <div ref={ref} className="project-motion">{children}</div>;
}
