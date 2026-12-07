import Image from '@/components/site-image';
import { ContactBanner } from '@/components/contact-banner';
import { ProjectExplorer } from '@/components/project-explorer';
import { ProjectLink } from '@/components/project-link';
import { ServicesSection } from '@/components/services-section';
import { CompanySection } from '@/components/company-section';
import { ContactSection } from '@/components/contact-section';
import { SectionAnchor } from '@/components/section-anchor';
import { SectionHeading } from '@/components/section-heading';
import { SpatialStory } from '@/components/spatial-story';
import { MotionReveal } from '@/components/motion-reveal';
import { ProcessSequence } from '@/components/process-sequence';
import { projects, steps } from '@/lib/content';
import { getLocale, text } from '@/lib/i18n';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const locale = getLocale((await params).locale);
  return <>
    <section id="home" className="hero">
      <div className="hero-image"><Image src="/images/design/MAHF_SzEbto.jpg" alt={text(locale, 'تصميم واجهة وحديقة فيلا جوناثان في إسبانيا', 'Jonathan Villa in Spain — architectural facade and landscaped garden')} fill preload sizes="100vw" /></div>
      <div className="hero-shade" />
      <div className="container hero-inner">
        <div className="hero-copy"><p className="eyebrow light" dir="ltr">ARCHAZ GROUP · SPACES WITH PURPOSE</p><h1>{text(locale, 'فكرة تُرسم.\nمساحة تُعاش.', 'Ideas take shape.\nSpaces come alive.').split('\n').map(line => <span className="hero-line-mask" key={line}><span className="hero-line">{line}</span></span>)}</h1><p className="hero-description">{text(locale, 'نصمّم برؤية. وننفّذ بإتقان.\nمن أول خط، لآخر تفصيلة في مكانك.', 'Designed with vision. Crafted with care.\nFrom the first sketch to the final detail.')}</p><div className="hero-actions"><SectionAnchor locale={locale} section="work" className="button button-gold">{text(locale, 'اكتشف أعمالنا', 'Explore our work')}</SectionAnchor><SectionAnchor locale={locale} section="contact" className="hero-secondary">{text(locale, 'ابدأ حكاية مساحتك', 'Start your space’s story')}</SectionAnchor></div></div>
        <div className="hero-bottom"><span dir="ltr">ARCHITECTURE / INTERIORS / FIT-OUT</span><ProjectLink locale={locale} slug="jonathan-villa" className="hero-project"><span>{text(locale, 'من أعمالنا', 'Featured project')}</span><strong>{text(locale, 'فيلا جوناثان · إسبانيا', 'Jonathan Villa · Spain')}</strong></ProjectLink></div>
      </div>
    </section>

    <section className="intro-strip container"><p>{text(locale, 'رؤية واحدة.\nإمكانيات متكاملة.', 'One vision.\nEvery possibility.')}</p><span>{text(locale, 'تصميم معماري وداخلي', 'Architecture & interiors')}</span><span>{text(locale, 'تنفيذ وتشطيبات', 'Construction & fit-out')}</span><span>{text(locale, 'أثاث وأعمال خشبية', 'Furniture & joinery')}</span><span className="strip-note" dir="ltr">DESIGN. BUILD. BELONG.</span></section>

    <section className="section container studio-intro">
      <MotionReveal className="studio-copy"><span className="eyebrow" dir="ltr">THE ARCHAZ APPROACH</span><h2>{text(locale, 'مساحتك،\nمن منظور مختلف.', 'Your space.\nA different perspective.')}</h2><p className="large-copy">{text(locale, 'نؤمن إن المكان الناجح بيبدأ بفهم الناس اللي هتعيش فيه.', 'A great space begins with understanding the people who will use it.')}</p><p>{text(locale, 'أركاز تجمع التصميم المعماري والداخلي مع خبرة التنفيذ وتصنيع الأثاث. نربط بين الفكرة والخامة والتفصيلة، عشان كل مرحلة تكمّل اللي قبلها.', 'ARCHAZ brings architecture and interior design together with fit-out expertise and furniture manufacturing. We connect the idea, the material and the detail, so every stage builds on the last.')}</p><SectionAnchor locale={locale} section="studio" className="text-link">{text(locale, 'تعرّف على أركاز', 'Meet the studio')}</SectionAnchor></MotionReveal>
      <MotionReveal className="studio-visual" delay={100}><div className="studio-image"><Image src="/images/design/MAHW2BDMviU.jpg" alt={text(locale, 'فناء منزل سابا بأقواس وإضاءة دافئة', 'Saba Residence courtyard with arches and warm lighting')} fill sizes="(max-width: 800px) 92vw, 45vw" /></div><div className="studio-note"><span dir="ltr">THOUGHTFULLY DESIGNED.<br />CAREFULLY BUILT.</span><span>{text(locale, 'التفاصيل تصنع الفرق.', 'The difference is in the details.')}</span></div></MotionReveal>
    </section>

    <SpatialStory locale={locale} />

    <ServicesSection locale={locale} />

    <section id="work" className="section container" aria-labelledby="work-title"><SectionHeading id="work-title" eyebrow="SELECTED WORK" title={text(locale, 'مساحات تحكي عنّا.', 'Our work speaks for us.')} description={text(locale, 'تصفّح أعمالنا، وافتح أي مشروع لعرض صوره وتفاصيله من غير ما تسيب الصفحة.', 'Browse our work and open any project for its images and details, without leaving the page.')} /><ProjectExplorer projects={projects} locale={locale} /></section>

    <section className="world-section"><div className="container world-inner"><div><span className="eyebrow light" dir="ltr">ROOTED IN EGYPT. THINKING BEYOND.</span><h2>{text(locale, 'رؤى مختلفة.\nنفس الاهتمام بالتفاصيل.', 'Different places.\nThe same attention to detail.')}</h2></div><div className="world-content"><p>{text(locale, 'من مصر إلى المملكة المتحدة وإسبانيا والخليج، يضم بورتفوليو أركاز مشاريع بسياقات وثقافات مختلفة. كل مكان له حكاية، وكل مشروع له استجابته الخاصة.', 'From Egypt to the United Kingdom, Spain and the Gulf, our portfolio spans different contexts and cultures. Every place has a story. Every project deserves its own response.')}</p><div className="country-list"><span>{text(locale, 'مصر', 'Egypt')}</span><span>{text(locale, 'المملكة المتحدة', 'United Kingdom')}</span><span>{text(locale, 'إسبانيا', 'Spain')}</span><span>{text(locale, 'السعودية', 'Saudi Arabia')}</span><span>{text(locale, 'الكويت', 'Kuwait')}</span><span>{text(locale, 'المغرب', 'Morocco')}</span></div></div></div></section>

    <CompanySection locale={locale} />
    <section className="section container"><SectionHeading eyebrow="A CONSIDERED JOURNEY" title={text(locale, 'كل تفصيلة، في وقتها.', 'Considered, at every step.')} /><ProcessSequence>{steps.map(step => <article key={step.title.en}><span className="process-mark" aria-hidden="true"><svg className="process-check" viewBox="0 0 24 24" fill="none"><path d="m5 12 4.5 4.5L19 7" pathLength="1" /></svg></span><h3>{step.title[locale]}</h3><p>{step.description[locale]}</p></article>)}</ProcessSequence></section>
    <ContactBanner locale={locale} />
    <ContactSection locale={locale} />
  </>;
}
