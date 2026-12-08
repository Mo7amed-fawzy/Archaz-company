'use client';

import { startTransition, useDeferredValue, useEffect, useRef, useState, ViewTransition } from 'react';
import { categoryLabels, type Division, type Project, type ProjectCategory } from '@/lib/content';
import { text, type Locale } from '@/lib/i18n';
import { scrollToSection } from '@/lib/sections';
import { ProjectCard } from './project-card';
import { ProjectDetailsDialog } from './project-details-dialog';
import { PROJECT_OPEN_EVENT } from './project-link';

interface ProjectExplorerProps {
  projects: Project[];
  locale: Locale;
}

function restoreContext(slug: string, section?: string, trigger?: HTMLElement | null) {
  requestAnimationFrame(() => {
    if (section) scrollToSection(section);
    else (trigger?.isConnected ? trigger : document.getElementById(`project-${slug}`)?.querySelector<HTMLElement>('h3 a'))?.focus({ preventScroll: true });
  });
}

export function ProjectExplorer({ projects, locale }: ProjectExplorerProps) {
  const [division, setDivision] = useState<Division | 'all'>('all');
  const [category, setCategory] = useState<ProjectCategory | 'all'>('all');
  const [query, setQuery] = useState('');
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const selectedRef = useRef<string | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const nextSectionRef = useRef<string | undefined>(undefined);
  const selectedProject = projects.find(project => project.slug === selectedSlug);
  const deferredQuery = useDeferredValue(query.trim().toLocaleLowerCase());
  const filtered = projects.filter(project => (division === 'all' || project.division === division) && (category === 'all' || project.category === category) && `${project.title.ar} ${project.title.en} ${project.location.ar} ${project.location.en}`.toLocaleLowerCase().includes(deferredQuery));
  const filters = [
    { value: 'all', label: text(locale, 'كل الأعمال', 'All work') },
    { value: 'design', label: text(locale, 'التصميم', 'Design') },
    { value: 'execution', label: text(locale, 'التنفيذ والأثاث', 'Fit-out & furniture') },
  ] as const;

  useEffect(() => {
    function syncSelection() {
      const search = new URLSearchParams(window.location.search);
      const valueSlug = search.get('project');
      const selected = projects.some(project => project.slug === valueSlug) ? valueSlug : null;
      const previous = selectedRef.current;
      selectedRef.current = selected;
      setSelectedSlug(selected);
      if (previous && !selected) {
        restoreContext(previous, nextSectionRef.current, triggerRef.current);
        nextSectionRef.current = undefined;
      }
      const value = search.get('division');
      setDivision(value === 'design' || value === 'execution' ? value : 'all');
    }
    syncSelection();
    function openFromLink(event: Event) {
      if (!(event instanceof CustomEvent)) return;
      const slug: unknown = event.detail;
      const project = projects.find(project => project.slug === slug);
      if (project) openProject(project);
    }
    window.addEventListener('popstate', syncSelection);
    window.addEventListener(PROJECT_OPEN_EVENT, openFromLink);
    return () => {
      window.removeEventListener('popstate', syncSelection);
      window.removeEventListener(PROJECT_OPEN_EVENT, openFromLink);
    };
  }, [projects]);

  function openProject(project: Project) {
    triggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    selectedRef.current = project.slug;
    setSelectedSlug(project.slug);
    const url = new URL(window.location.href);
    url.searchParams.set('project', project.slug);
    url.hash = 'work';
    window.history.pushState({ ...window.history.state, archazProject: true }, '', url);
  }

  function closeProject(section?: string) {
    if (window.history.state?.archazProject) {
      nextSectionRef.current = section;
      window.history.back();
      return;
    }
    const closedSlug = selectedSlug;
    selectedRef.current = null;
    setSelectedSlug(null);
    const url = new URL(window.location.href);
    url.searchParams.delete('project');
    window.history.replaceState(window.history.state, '', url);
    if (closedSlug) restoreContext(closedSlug, section, triggerRef.current);
  }

  function chooseDivision(value: Division | 'all') {
    startTransition(() => setDivision(value));
    const url = new URL(window.location.href);
    if (value === 'all') url.searchParams.delete('division');
    else url.searchParams.set('division', value);
    window.history.replaceState(window.history.state, '', url);
  }

  return <>
    <div className="project-toolbar">
      <div className="filter-chips" role="group" aria-label={text(locale, 'القسم', 'Division')}>
        {filters.map(filter => <button type="button" key={filter.value} aria-pressed={division === filter.value} onClick={() => chooseDivision(filter.value)}>{filter.label}</button>)}
      </div>
      <div className="project-search-controls"><label className="search-field"><span className="sr-only">{text(locale, 'ابحث باسم المشروع أو البلد', 'Search project or country')}</span><svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></svg><input value={query} onChange={event => setQuery(event.target.value)} type="search" placeholder={text(locale, 'اسم المشروع أو البلد', 'Project or country')} /></label>
        <label className="select-field"><span className="sr-only">{text(locale, 'نوع المشروع', 'Project type')}</span><select value={category} onChange={event => {
          const value = event.target.value;
          if (value === 'all' || value === 'residential' || value === 'commercial' || value === 'hospitality') startTransition(() => setCategory(value));
        }}><option value="all">{text(locale, 'كل الأنواع', 'All types')}</option>{Object.entries(categoryLabels).map(([value, label]) => <option key={value} value={value}>{label[locale]}</option>)}</select></label>
      </div>
    </div>
    <p className="results-count" aria-live="polite">{text(locale, `عرض ${filtered.length} من ${projects.length} مشاريع مختارة`, `Showing ${filtered.length} of ${projects.length} selected projects`)}</p>
    {filtered.length ? <div className="projects-grid featured-grid">{filtered.map(project => <ViewTransition key={project.slug} default="project-reflow" enter="project-enter" exit="project-exit"><ProjectCard project={project} locale={locale} onOpen={openProject} /></ViewTransition>)}</div> : <ViewTransition enter="project-enter" exit="project-exit"><div className="empty-state"><h2>{text(locale, 'خلّينا نجرّب بحث تاني', 'Try a different search')}</h2><p>{text(locale, 'مفيش مشاريع مطابقة للاختيارات دي.', 'No projects match these filters.')}</p><button className="button" onClick={() => { setQuery(''); startTransition(() => setCategory('all')); chooseDivision('all'); }}>{text(locale, 'عرض كل الأعمال', 'Reset filters')}</button></div></ViewTransition>}
    {selectedProject && <ProjectDetailsDialog key={selectedProject.slug} project={selectedProject} locale={locale} onClose={closeProject} />}
  </>;
}
