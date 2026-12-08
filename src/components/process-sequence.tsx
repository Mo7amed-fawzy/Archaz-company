'use client';

import { useEffect, useRef, type ReactNode } from 'react';

export function ProcessSequence({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || !('IntersectionObserver' in window)) return;
    const paths = Array.from(node.querySelectorAll<SVGPathElement>('.process-check path'));
    if (!paths.length || paths.some(path => !path.animate)) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const visible = new Set<Element>();
    let next = 0;
    let animation: Animation | undefined;

    function complete(path: SVGPathElement) {
      path.style.strokeDashoffset = '0';
      path.closest<HTMLElement>('.process-mark')?.setAttribute('data-checked', 'true');
    }

    function advance() {
      if (animation || preference.matches) return;
      const headerBottom = document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 96;
      while (next < paths.length) {
        const path = paths[next];
        const bounds = path.getBoundingClientRect();
        if (bounds.bottom < headerBottom) {
          complete(path);
          next += 1;
          continue;
        }
        if (!visible.has(path)) return;
        const mark = path.closest<HTMLElement>('.process-mark');
        if (!mark) return;
        animation = mark.animate([
          { transform: 'scale(1)', offset: 0 },
          { transform: 'scale(.82)', offset: .55 },
          { transform: 'scale(1)', offset: 1 },
        ], { duration: 280, easing: 'cubic-bezier(.4, 0, .2, 1)' });
        animation.onfinish = () => {
          animation?.cancel();
          animation = path.animate([
            { strokeDashoffset: '1' },
            { strokeDashoffset: '0' },
          ], { duration: 460, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'forwards' });
          animation.onfinish = () => {
            complete(path);
            animation?.cancel();
            animation = undefined;
            next += 1;
            advance();
          };
        };
        return;
      }
      observer.disconnect();
    }

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      advance();
    }, { threshold: [0, 1], rootMargin: '0px 0px -12% 0px' });

    function respectMotionPreference() {
      if (preference.matches) {
        if (animation) animation.onfinish = null;
        animation?.cancel();
        animation = undefined;
        paths.forEach(complete);
        next = paths.length;
        observer.disconnect();
      }
    }

    if (!preference.matches) {
      node.dataset.process = 'ready';
      paths.forEach(path => observer.observe(path));
    } else respectMotionPreference();
    preference.addEventListener('change', respectMotionPreference);

    return () => {
      observer.disconnect();
      if (animation) animation.onfinish = null;
      animation?.cancel();
      preference.removeEventListener('change', respectMotionPreference);
      delete node.dataset.process;
      paths.forEach(path => {
        path.style.removeProperty('stroke-dashoffset');
        path.closest<HTMLElement>('.process-mark')?.removeAttribute('data-checked');
      });
    };
  }, []);

  return <div ref={ref} className="process-grid">{children}</div>;
}
