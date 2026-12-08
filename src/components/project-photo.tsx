'use client';

import { useEffect, useRef, type SyntheticEvent } from 'react';
import Image from './site-image';

interface ProjectPhotoProps {
  src: string;
  alt: string;
}

export function ProjectPhoto({ src, alt }: ProjectPhotoProps) {
  const animationRef = useRef<Animation | null>(null);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const stop = () => animationRef.current?.cancel();
    preference.addEventListener('change', stop);
    return () => {
      stop();
      preference.removeEventListener('change', stop);
    };
  }, []);

  function reveal(event: SyntheticEvent<HTMLImageElement>) {
    animationRef.current?.cancel();
    if (!event.currentTarget.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    animationRef.current = event.currentTarget.animate([{ opacity: .35 }, { opacity: 1 }], {
      duration: 320,
      easing: 'ease-out',
    });
  }

  return <Image src={src} alt={alt} fill sizes="(max-width: 800px) 96vw, 62vw" onLoad={reveal} />;
}
