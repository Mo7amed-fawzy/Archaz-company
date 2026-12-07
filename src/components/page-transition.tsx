'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef, ViewTransition, type ReactNode } from 'react';
import { shouldResetPageScroll } from '@/lib/navigation';

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const previousPath = useRef<string | null>(null);
  const historyPath = useRef<string | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function rememberHistoryNavigation() {
      historyPath.current = window.location.pathname;
    }
    window.addEventListener('popstate', rememberHistoryNavigation);
    return () => window.removeEventListener('popstate', rememberHistoryNavigation);
  }, []);

  useLayoutEffect(() => {
    const reset = shouldResetPageScroll(previousPath.current, pathname, historyPath.current, window.location.hash);
    previousPath.current = pathname;
    historyPath.current = null;
    if (!reset) return;
    contentRef.current?.setAttribute('data-route-entry', 'true');
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    const heading = contentRef.current?.querySelector<HTMLElement>('h1');
    heading?.setAttribute('tabindex', '-1');
    heading?.focus({ preventScroll: true });
    if (!('startViewTransition' in document) && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      contentRef.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' });
    }
  }, [pathname]);

  return <ViewTransition key={pathname} name="page-content" default="none" enter="page-enter" exit="page-exit" share="page-crossfade"><div ref={contentRef} className="page-content">{children}</div></ViewTransition>;
}
