import type { LocalizedText } from './i18n';

export interface NavigationSection {
  id: string;
  label: LocalizedText;
}

export const navigationSections: NavigationSection[] = [
  { id: 'home', label: { ar: 'الرئيسية', en: 'Home' } },
  { id: 'design', label: { ar: 'التصميم', en: 'Design' } },
  { id: 'execution', label: { ar: 'التنفيذ والأثاث', en: 'Fit-out & furniture' } },
  { id: 'work', label: { ar: 'أعمالنا', en: 'Our work' } },
  { id: 'studio', label: { ar: 'عن أركاز', en: 'The studio' } },
  { id: 'contact', label: { ar: 'تواصل معنا', en: 'Contact' } },
];

export function sectionForHash(hash: string): string {
  const id = hash.replace(/^#/, '');
  if (id.startsWith('project-')) return 'work';
  if (id === 'privacy') return 'contact';
  return navigationSections.some(section => section.id === id) ? id : 'home';
}

export function scrollToSection(id: string): void {
  const target = document.getElementById(id);
  if (!target) return;
  if (target instanceof HTMLDetailsElement) target.open = true;
  if (window.location.hash !== `#${id}`) window.history.pushState(window.history.state, '', `#${id}`);
  target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
  const heading = target.querySelector<HTMLElement>('h1, h2, h3') ?? target;
  heading.setAttribute('tabindex', '-1');
  heading.focus({ preventScroll: true });
}
