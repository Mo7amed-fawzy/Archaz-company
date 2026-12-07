import { SectionAnchor } from './section-anchor';
import { Brand } from './brand';
import { contact } from '@/lib/content';
import { text, type Locale } from '@/lib/i18n';

export function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div><Brand locale={locale} footer /><p className="footer-description">{text(locale, 'من أول فكرة، لآخر تفصيلة.\nعمارة وتصميم وتنفيذ تحت سقف واحد.', 'From the first idea to the final detail.\nArchitecture, design and delivery, together.')}</p></div>
        <div><h2>{text(locale, 'اكتشف أركاز', 'Explore ARCHAZ')}</h2><SectionAnchor locale={locale} section="work">{text(locale, 'أعمالنا', 'Our work')}</SectionAnchor><SectionAnchor locale={locale} section="design">{text(locale, 'التصميم المعماري', 'Architecture & design')}</SectionAnchor><SectionAnchor locale={locale} section="execution">{text(locale, 'التنفيذ والأثاث', 'Fit-out & furniture')}</SectionAnchor><SectionAnchor locale={locale} section="studio">{text(locale, 'عن الشركة', 'The studio')}</SectionAnchor></div>
        <div><h2>{text(locale, 'لنبقَ على تواصل', 'Stay in touch')}</h2><a href={`mailto:${contact.email}`} dir="ltr">{contact.email}</a><a href={`tel:${contact.phone}`} dir="ltr">+20 101 209 9396</a><div className="social-links"><a href={contact.instagram} target="_blank" rel="noreferrer">Instagram</a><a href={contact.behance} target="_blank" rel="noreferrer">Behance</a><a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></div></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} ARCHAZ GROUP</span><span>{text(locale, 'مساحات تبدأ منك.', 'Spaces begin with you.')}</span><SectionAnchor locale={locale} section="privacy">{text(locale, 'الخصوصية', 'Privacy')}</SectionAnchor></div>
    </footer>
  );
}
