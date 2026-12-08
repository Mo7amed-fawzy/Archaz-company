'use client';

import Image from '@/components/site-image';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { categoryLabels, divisions, type Project } from '@/lib/content';
import { text, type Locale } from '@/lib/i18n';
import { ProjectPhoto } from './project-photo';

interface ProjectDetailsDialogProps {
  project: Project;
  locale: Locale;
  onClose: (section?: string) => void;
}

export function ProjectDetailsDialog({ project, locale, onClose }: ProjectDetailsDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const exitRef = useRef<Animation | null>(null);
  const nextSectionRef = useRef<string | undefined>(undefined);
  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (!dialog.open) dialog.showModal();
    closeRef.current?.focus();
    return () => {
      if (exitRef.current) exitRef.current.onfinish = null;
      exitRef.current?.cancel();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  function move(direction: number) {
    setImageIndex(index => (index + direction + project.images.length) % project.images.length);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    move((event.key === 'ArrowRight' ? 1 : -1) * (locale === 'ar' ? -1 : 1));
  }

  function continueTo(section: string) {
    requestClose(section);
  }

  function requestClose(section?: string) {
    const dialog = dialogRef.current;
    if (!dialog?.open || exitRef.current) return;
    nextSectionRef.current = section;
    if (!dialog.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      dialog.close();
      return;
    }
    dialog.dataset.closing = 'true';
    exitRef.current = dialog.animate([{ opacity: 1, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(12px)' }], { duration: 160, easing: 'ease-in', fill: 'forwards' });
    exitRef.current.onfinish = () => dialog.close();
  }

  return <dialog ref={dialogRef} className="project-dialog" aria-labelledby="project-dialog-title" aria-describedby="project-dialog-description" onCancel={event => { event.preventDefault(); requestClose(); }} onClose={() => onClose(nextSectionRef.current)} onKeyDown={handleKeyDown} onClick={event => { if (event.target === event.currentTarget) requestClose(); }}>
    <div className="project-dialog-header"><div><span className="eyebrow" dir="ltr">{project.division === 'design' ? 'ARCHITECTURE & DESIGN' : 'FIT-OUT & FURNITURE'}</span><h2 id="project-dialog-title">{project.title[locale]}</h2></div><button ref={closeRef} className="button button-small" type="button" onClick={() => requestClose()}>{text(locale, 'إغلاق', 'Close')} ×</button></div>
    <div className="project-dialog-grid"><div className="project-dialog-media"><div className="project-dialog-image"><ProjectPhoto src={project.images[imageIndex]} alt={text(locale, `${project.title.ar} — صورة ${imageIndex + 1}`, `${project.title.en} — view ${imageIndex + 1}`)} /></div><div className="project-photo-controls"><button type="button" onClick={() => move(-1)} disabled={project.images.length < 2}>{text(locale, 'السابق', 'Previous')}</button><span aria-live="polite">{imageIndex + 1} / {project.images.length}</span><button type="button" onClick={() => move(1)} disabled={project.images.length < 2}>{text(locale, 'التالي', 'Next')}</button></div><div className="project-thumbnails" role="group" aria-label={text(locale, 'اختيار صورة المشروع', 'Choose a project image')}>{project.images.map((src, index) => <button key={src} type="button" aria-pressed={imageIndex === index} aria-label={text(locale, `عرض الصورة ${index + 1}`, `Show image ${index + 1}`)} onClick={() => setImageIndex(index)}><Image src={src} alt="" width={90} height={64} /></button>)}</div></div>
      <div className="project-dialog-story"><p className="project-dialog-location">{project.location[locale]} · {categoryLabels[project.category][locale]}</p><p id="project-dialog-description">{project.description[locale]}</p><dl className="project-facts"><div><dt>{text(locale, 'القسم', 'Division')}</dt><dd>{divisions[project.division].title[locale]}</dd></div><div><dt>{text(locale, 'نطاق العمل', 'Scope of work')}</dt><dd>{project.services.map(service => service[locale]).join(' · ')}</dd></div><div><dt>{text(locale, 'نوع الصور', 'Image type')}</dt><dd>{project.imageKind[locale]}</dd></div></dl><button type="button" className="button" onClick={() => continueTo('contact')}>{text(locale, 'نتكلم عن مشروعك', 'Let’s talk about your project')}</button><button type="button" className="project-service-link" onClick={() => continueTo(project.division)}>{text(locale, 'تعرّف على خدمات القسم', 'Explore this division’s services')}</button></div>
    </div>
  </dialog>;
}
