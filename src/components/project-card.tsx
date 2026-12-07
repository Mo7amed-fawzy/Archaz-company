'use client';

import { localeHome } from '@/lib/site-path';
import Image from '@/components/site-image';
import type { MouseEvent } from 'react';
import { categoryLabels, type Project } from '@/lib/content';
import type { Locale } from '@/lib/i18n';
import { ProjectMotion } from './project-motion';

interface ProjectCardProps {
  project: Project;
  locale: Locale;
  onOpen: (project: Project) => void;
}

export function ProjectCard({ project, locale, onOpen }: ProjectCardProps) {
  function open(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onOpen(project);
  }
  const href = `${localeHome(locale)}?project=${project.slug}#work`;
  return (
    <ProjectMotion><article className="project-card" id={`project-${project.slug}`}>
      <a href={href} onClick={open} className="project-image-link" tabIndex={-1} aria-hidden="true">
        <div className="project-image-plane"><Image src={project.images[0]} alt="" fill sizes="(max-width: 680px) 92vw, (max-width: 1000px) 45vw, 44vw" className="project-image" /></div>
        <span className="project-light" aria-hidden="true" />
        <span className="project-category">{categoryLabels[project.category][locale]}</span>
        <span className="project-view">{locale === 'ar' ? 'اكتشف المشروع' : 'Explore project'}</span>
      </a>
      <div className="project-card-info"><div><h3><a href={href} onClick={open} aria-haspopup="dialog">{project.title[locale]}</a></h3><p>{project.location[locale]}</p></div><span className="project-division">{locale === 'ar' ? project.division === 'design' ? 'تصميم' : 'تنفيذ' : project.division === 'design' ? 'DESIGN' : 'FIT-OUT'}</span></div>
    </article></ProjectMotion>
  );
}
