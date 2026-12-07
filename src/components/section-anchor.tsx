'use client';

import { localeHome } from '@/lib/site-path';
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react';
import { scrollToSection } from '@/lib/sections';
import type { Locale } from '@/lib/i18n';

interface SectionAnchorProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  locale: Locale;
  section: string;
  children: ReactNode;
}

export function SectionAnchor({ locale, section, children, onClick, ...props }: SectionAnchorProps) {
  function navigate(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    onClick?.(event);
    if (event.defaultPrevented || window.location.pathname.replace(/\/$/, '') !== localeHome(locale).replace(/\/$/, '')) return;
    event.preventDefault();
    requestAnimationFrame(() => scrollToSection(section));
  }

  return <a href={`${localeHome(locale)}#${section}`} onClick={navigate} {...props}>{children}</a>;
}
