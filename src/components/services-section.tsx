import Image from '@/components/site-image';
import { SectionHeading } from './section-heading';
import { SectionAnchor } from './section-anchor';
import { divisions, type Division } from '@/lib/content';
import { text, type Locale } from '@/lib/i18n';

export function ServicesSection({ locale }: { locale: Locale }) {
  return <section className="section divisions-section" aria-labelledby="services-title"><div className="container">
    <SectionHeading id="services-title" eyebrow="ONE GROUP. TWO CONNECTED WORLDS." title={text(locale, 'من التصوّر إلى الواقع.', 'From vision to reality.')} description={text(locale, 'تقدر تبدأ معانا بتصميم، أو تنفيذ، أو رحلة متكاملة تجمع الاتنين.', 'Come to us for design, delivery, or a complete journey that brings both together.')} />
    <div className="division-grid">{(['design', 'execution'] as Division[]).map(division => <SectionAnchor key={division} locale={locale} section={division} className="division-card"><Image src={divisions[division].image} alt="" fill sizes="(max-width: 680px) 92vw, 46vw" /><div className="division-card-shade" /><div className="division-card-content"><span className="eyebrow light" dir="ltr">{divisions[division].eyebrow}</span><h3>{divisions[division].shortTitle[locale]}</h3><p>{division === 'design' ? text(locale, 'عمارة · تصميم داخلي · لاندسكيب · تصوّر ثلاثي الأبعاد', 'Architecture · Interiors · Landscape · Visualization') : text(locale, 'تنفيذ · تشطيبات · أثاث · أعمال خشبية', 'Fit-out · Finishes · Furniture · Joinery')}</p><span className="division-discover">{text(locale, 'اكتشف الخدمات', 'Explore the services')}<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 18 18 6M6 6h12v12" /></svg></span></div></SectionAnchor>)}</div>
    <div className="service-panels">{(['design', 'execution'] as Division[]).map(division => <article id={division} key={division} className="service-panel" aria-labelledby={`${division}-title`}><div className="service-panel-intro"><span className="eyebrow" dir="ltr">{divisions[division].eyebrow}</span><h2 id={`${division}-title`}>{divisions[division].title[locale]}</h2><p>{divisions[division].description[locale]}</p><SectionAnchor locale={locale} section="work" className="text-link">{text(locale, 'شاهد أعمالنا', 'Explore our work')}</SectionAnchor></div><div className="service-accordions">{divisions[division].services.map(service => <details key={service.title.en}><summary>{service.title[locale]}<span aria-hidden="true">+</span></summary><p>{service.description[locale]}</p></details>)}</div></article>)}</div>
  </div></section>;
}
