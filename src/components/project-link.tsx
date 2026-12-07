'use client';

import { localeHome } from '@/lib/site-path';
import type { MouseEvent, ReactNode } from 'react';
import type { Locale } from '@/lib/i18n';

export const PROJECT_OPEN_EVENT = 'archaz:open-project';

interface ProjectLinkProps {
  locale: Locale;
  slug: string;
  className?: string;
  children: ReactNode;
}

export function ProjectLink({ locale, slug, className, children }: ProjectLinkProps) {
  function open(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || window.location.pathname.replace(/\/$/, '') !== localeHome(locale).replace(/\/$/, '')) return;
    event.preventDefault();
    window.dispatchEvent(new CustomEvent(PROJECT_OPEN_EVENT, { detail: slug }));
  }

  return <a href={`${localeHome(locale)}?project=${slug}#work`} className={className} onClick={open} aria-haspopup="dialog">{children}</a>;
}
