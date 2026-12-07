'use client';

import { useEffect, useRef, type ReactNode, type RefObject } from 'react';

export function useReveal(ref: RefObject<HTMLElement | null>, delay = 0) {
  useEffect(() => {
    const node = ref.current;
    if (!node || !('IntersectionObserver' in window) || !node.animate) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let observer: IntersectionObserver | undefined;
    let animation: Animation | undefined;

    function settle() {
      observer?.disconnect();
      if (animation) {
        animation.onfinish = null;
        animation.cancel();
      }
      node?.removeAttribute('data-reveal');
    }

    function prepare() {
      settle();
      if (!node || preference.matches || node.getBoundingClientRect().top < window.innerHeight * 0.94) return;
      node.dataset.reveal = 'prepared';
      observer = new IntersectionObserver(entries => {
        if (!entries.some(entry => entry.isIntersecting)) return;
        observer?.disconnect();
        animation = node.animate([
          { opacity: 0, transform: 'translate3d(0, 38px, 0)' },
          { opacity: 1, transform: 'translate3d(0, 0, 0)' },
        ], { duration: 850, delay, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'both' });
        animation.onfinish = settle;
      }, { threshold: 0.08, rootMargin: '0px 0px -5% 0px' });
      observer.observe(node);
    }

    prepare();
    preference.addEventListener('change', prepare);
    node.addEventListener('focusin', settle);
    return () => {
      settle();
      preference.removeEventListener('change', prepare);
      node.removeEventListener('focusin', settle);
    };
  }, [ref, delay]);
}

interface MotionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function MotionReveal({ children, className = '', delay = 0 }: MotionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref, delay);
  return <div ref={ref} className={`motion-reveal ${className}`}>{children}</div>;
}
