'use client';

import Image from '@/components/site-image';
import { ProjectLink } from './project-link';
import { useEffect, useRef } from 'react';
import { easeReveal } from '@/lib/motion';
import { text, type Locale } from '@/lib/i18n';

export function SpatialStory({ locale }: { locale: Locale }) {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const replayRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const visual = frameRef.current;
    if (!section || !visual || !('IntersectionObserver' in window)) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let dispose = () => {};

    function configure() {
      dispose();
      if (!section || !visual) return;
      if (reducedMotion.matches) {
        delete section.dataset.motion;
        visual.style.removeProperty('--story-progress');
        replayRef.current = null;
        return;
      }

      let frame = 0;
      let completed = false;
      const setProgress = (value: number) => visual.style.setProperty('--story-progress', value.toFixed(4));
      section.dataset.motion = 'reveal';

      function replay() {
        cancelAnimationFrame(frame);
        let start: number | undefined;
        setProgress(0);
        function tick(time: number) {
          start ??= time;
          const progress = Math.min(1, (time - start) / 1900);
          setProgress(easeReveal(progress));
          frame = progress < 1 ? requestAnimationFrame(tick) : 0;
        }
        frame = requestAnimationFrame(tick);
      }

      setProgress(0);
      const observer = new IntersectionObserver(entries => {
        const inView = entries.some(entry => entry.isIntersecting && entry.intersectionRatio >= 0.4);
        if (inView && !completed) {
          completed = true;
          replay();
        } else if (!inView && frame) {
          cancelAnimationFrame(frame);
          frame = 0;
          setProgress(1);
        }
      }, { threshold: 0.4 });
      observer.observe(visual);
      replayRef.current = replay;
      dispose = () => {
        observer.disconnect();
        cancelAnimationFrame(frame);
        delete section.dataset.motion;
        visual.style.removeProperty('--story-progress');
        replayRef.current = null;
      };
    }

    configure();
    reducedMotion.addEventListener('change', configure);
    return () => {
      dispose();
      reducedMotion.removeEventListener('change', configure);
    };
  }, []);

  return <section ref={sectionRef} className="spatial-story" aria-labelledby="spatial-story-title">
    <div className="story-sticky container">
      <div className="story-heading"><div><span className="eyebrow light" dir="ltr">THE ART OF ENVISIONING</span><h2 id="spatial-story-title">{text(locale, 'من أول خط، لمشهد كامل.', 'From a line to a living vision.')}</h2></div><p>{text(locale, 'نستكشف الكتلة، نضبط التفاصيل، ونكشف شخصية المكان.', 'Exploring form. Refining detail. Revealing a sense of place.')}</p></div>
      <div className="story-frame" ref={frameRef}>
        <div className="story-concept" aria-hidden="true"><Image src="/images/design/MAHWxkjnDHo.jpg" alt="" fill sizes="(max-width: 680px) 92vw, 90vw" /><span className="story-concept-label" dir="ltr">THE CONCEPT</span><div className="story-drafting-grid" /></div>
        <div className="story-render"><Image src="/images/design/MAHWxtujk0M.jpg" alt={text(locale, 'الرؤية المعمارية لفيلا جوناثان في ميخاس، إسبانيا', 'The architectural vision for Jonathan Villa in Mijas, Spain')} fill sizes="(max-width: 680px) 92vw, 90vw" /><span className="story-render-label" dir="ltr">THE VISION</span></div>
        <div className="story-scan-line" aria-hidden="true"><span /><span /></div>
        <div className="story-corner story-corner-start" aria-hidden="true" /><div className="story-corner story-corner-end" aria-hidden="true" />
      </div>
      <div className="story-footer"><div><span dir="ltr">JONATHAN VILLA · MIJAS, SPAIN</span><span>{text(locale, 'تصوّر معماري', 'Architectural visualization')}</span></div><button type="button" className="story-replay" onClick={() => replayRef.current?.()}>{text(locale, 'أعد المشهد', 'Replay the reveal')}</button><ProjectLink locale={locale} slug="jonathan-villa" className="text-link">{text(locale, 'اكتشف المشروع', 'Explore the project')}</ProjectLink></div>
    </div>
  </section>;
}
