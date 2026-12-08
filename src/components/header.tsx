'use client';

import Link from 'next/link';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Brand } from './brand';
import { SectionAnchor } from './section-anchor';
import { navigationSections, sectionForHash } from '@/lib/sections';
import { text, type Locale } from '@/lib/i18n';

export function Header({ locale }: { locale: Locale }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const otherLocale = locale === 'ar' ? 'en' : 'ar';
  const languagePath = `/${otherLocale}#${activeSection}`;

  const closeMenu = useCallback(() => {
    dialogRef.current?.close();
    setMenuOpen(false);
  }, []);

  useLayoutEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, [menuOpen]);

  useEffect(() => {
    const desktop = window.matchMedia(locale === 'ar' ? '(min-width: 1051px)' : '(min-width: 1201px)');
    const closeOnDesktop = () => { if (desktop.matches) closeMenu(); };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, [locale, closeMenu]);

  useEffect(() => {
    const targets = navigationSections.map(section => document.getElementById(section.id)).filter((node): node is HTMLElement => node !== null);
    let frame = 0;
    function update() {
      frame = 0;
      const offset = (document.querySelector('.site-header')?.getBoundingClientRect().height ?? 96) + 45;
      let current = 'home';
      for (const target of targets) {
        if (target.getBoundingClientRect().top <= offset) current = target.id;
      }
      setActiveSection(current);
      const scrollRange = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      progressRef.current?.style.setProperty('--page-progress', String(scrollRange > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollRange)) : 0));
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update); }
    function syncHash() { setActiveSection(sectionForHash(window.location.hash)); schedule(); }
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    window.addEventListener('hashchange', syncHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', syncHash);
    };
  }, []);

  function openMenu() {
    if (!dialogRef.current?.open) dialogRef.current?.showModal();
    setMenuOpen(true);
    closeRef.current?.focus();
  }

  return <header className="site-header">
    <span ref={progressRef} className="reading-progress" aria-hidden="true" />
    <div className="header-inner container"><Brand locale={locale} /><nav className="desktop-nav" aria-label={text(locale, 'أقسام الصفحة', 'Page sections')}>{navigationSections.map(section => <SectionAnchor key={section.id} locale={locale} section={section.id} aria-current={activeSection === section.id ? 'location' : undefined}>{section.label[locale]}</SectionAnchor>)}</nav><div className="header-actions"><Link href={languagePath} hrefLang={otherLocale} lang={otherLocale} className="language-link">{locale === 'ar' ? 'EN' : 'عربي'}</Link><SectionAnchor locale={locale} section="contact" className="button button-small header-contact">{text(locale, 'احكِ لنا عن مشروعك', 'Start a project')}</SectionAnchor><button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-haspopup="dialog" onClick={openMenu} aria-label={text(locale, 'فتح القائمة', 'Open menu')}><span className="menu-lines" aria-hidden="true"><span /><span /></span></button></div></div>
    <dialog ref={dialogRef} id="mobile-navigation" className="mobile-menu" aria-label={text(locale, 'أقسام الصفحة', 'Page sections')} onCancel={closeMenu} onClose={() => setMenuOpen(false)}>
      <div className="header-inner container mobile-menu-header"><Brand locale={locale} onNavigate={closeMenu} /><div className="header-actions"><Link href={languagePath} hrefLang={otherLocale} lang={otherLocale} className="language-link" onNavigate={closeMenu}>{locale === 'ar' ? 'EN' : 'عربي'}</Link><button ref={closeRef} className="menu-toggle" type="button" onClick={closeMenu} aria-label={text(locale, 'إغلاق القائمة', 'Close menu')}><span className="menu-lines is-open" aria-hidden="true"><span /><span /></span></button></div></div>
      <nav className="mobile-nav container" aria-label={text(locale, 'تصفّح الأقسام', 'Explore the sections')}>{navigationSections.map(section => <SectionAnchor key={section.id} locale={locale} section={section.id} onClick={closeMenu} aria-current={activeSection === section.id ? 'location' : undefined}>{section.label[locale]}<span className="menu-link-marker" aria-hidden="true" /></SectionAnchor>)}</nav>
      <div className="mobile-menu-footer container"><p>{text(locale, 'كل أركاز، في مكان واحد.', 'All of ARCHAZ, in one place.')}</p><span dir="ltr">ARCHITECTURE · DESIGN · FIT-OUT</span></div>
    </dialog>
  </header>;
}
