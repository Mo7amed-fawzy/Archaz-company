'use client';

import Image from '@/components/site-image';
import { useRef, useState, type KeyboardEvent } from 'react';
import { text, type Locale } from '@/lib/i18n';

interface ProjectGalleryProps {
  images: string[];
  title: string;
  locale: Locale;
}

export function ProjectGallery({ images, title, locale }: ProjectGalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const move = (direction: number) => setActiveIndex(index => (index + direction + images.length) % images.length);
  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      move(event.key === 'ArrowRight' ? 1 : -1);
    }
  };

  return <>
    <div className="detail-gallery">{images.map((src, index) => <button type="button" key={src} className="gallery-item" aria-label={text(locale, `تكبير صورة ${index + 1} من ${title}`, `Enlarge image ${index + 1} of ${title}`)} onClick={() => { setActiveIndex(index); dialogRef.current?.showModal(); }}><Image src={src} alt={text(locale, `${title} — منظور ${index + 1}`, `${title} — view ${index + 1}`)} fill sizes="(max-width: 680px) 92vw, 48vw" /><span className="gallery-zoom" aria-hidden="true">+</span></button>)}</div>
    <dialog ref={dialogRef} className="image-dialog" onKeyDown={handleKeyDown} aria-label={text(locale, `صور مشروع ${title}`, `${title} image gallery`)} onClick={event => { if (event.target === event.currentTarget) dialogRef.current?.close(); }}>
      <div className="dialog-toolbar"><span>{title}</span><button type="button" className="dialog-close" onClick={() => dialogRef.current?.close()}>{text(locale, 'إغلاق', 'Close')} ×</button></div>
      <div className="dialog-image"><Image src={images[activeIndex]} alt={text(locale, `${title} — منظور ${activeIndex + 1}`, `${title} — view ${activeIndex + 1}`)} fill sizes="95vw" /></div>
      <div className="dialog-navigation"><button type="button" onClick={() => move(-1)}>{text(locale, 'السابق', 'Previous')}</button><span aria-live="polite">{activeIndex + 1} / {images.length}</span><button type="button" onClick={() => move(1)}>{text(locale, 'التالي', 'Next')}</button></div>
    </dialog>
  </>;
}
