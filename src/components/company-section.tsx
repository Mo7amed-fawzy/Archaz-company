import Image from '@/components/site-image';
import { SectionHeading } from './section-heading';
import { text, type Locale } from '@/lib/i18n';

export function CompanySection({ locale }: { locale: Locale }) {
  return <section id="studio" className="section company-section" aria-labelledby="studio-title"><div className="container"><span className="eyebrow" dir="ltr">THE STUDIO BEHIND THE SPACES</span><div className="company-intro"><h2 id="studio-title">{text(locale, 'نفكّر في الصورة الكبيرة.\nونعيش في التفاصيل.', 'Big-picture thinkers.\nDetail-obsessed makers.')}</h2><div><p className="large-copy">{text(locale, 'وراء كل مشروع، ناس ليها احتياجات وطموحات مختلفة. شغلنا إننا نفهم الحكاية دي، ونترجمها لمساحة لها معنى.', 'Behind every project are people with different needs and ambitions. Our work is to understand that story and translate it into a space with meaning.')}</p><p>{text(locale, 'نعمل على مشاريع سكنية وتجارية ومساحات ضيافة في سياقات مختلفة. ويتكامل قسم التصميم مع قسم التنفيذ والمصنع لتقريب المسافة بين ما تتخيّله وما تعيشه.', 'We work on residential, commercial and hospitality spaces across different contexts. Our design team, execution team and factory connect to bring what you imagine closer to what you experience.')}</p></div></div>
    <div className="values-grid company-values">{[
      { ar: 'نفهم قبل ما نصمّم', en: 'Understand before designing', descAr: 'احتياجك وطريقة استخدامك للمكان هما نقطة البداية.', descEn: 'Your needs and the way you use a space come first.' },
      { ar: 'نفكّر في التنفيذ', en: 'Think through delivery', descAr: 'التصميم والتفاصيل والخامات لازم يتكلموا نفس اللغة.', descEn: 'Design, details and materials need to speak the same language.' },
      { ar: 'نهتم بالتفاصيل', en: 'Care about the detail', descAr: 'جودة التجربة بتتكوّن من قرارات صغيرة، مدروسة.', descEn: 'The quality of the experience comes from small, considered decisions.' },
    ].map(value => <article key={value.en}><h3>{locale === 'ar' ? value.ar : value.en}</h3><p>{locale === 'ar' ? value.descAr : value.descEn}</p></article>)}</div>
    <SectionHeading eyebrow="THE PEOPLE BEHIND ARCHAZ" title={text(locale, 'خبرات مختلفة. رؤية مشتركة.', 'Different expertise. Shared vision.')} description={text(locale, 'مجلس إدارة أركاز كما يظهر في البروفايل التعريفي للشركة.', 'The ARCHAZ board of directors, as presented in the company profile.')} /><div className="board-image"><Image src="/images/company/board.jpg" alt={text(locale, 'مجلس إدارة أركاز وأسماء الأعضاء من البروفايل الرسمي', 'ARCHAZ board of directors and member names from the company profile')} fill sizes="92vw" /></div>
  </div></section>;
}
