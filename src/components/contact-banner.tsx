import { SectionAnchor } from './section-anchor';
import { text, type Locale } from '@/lib/i18n';

export function ContactBanner({ locale }: { locale: Locale }) {
  return <section className="contact-banner"><div className="container contact-banner-inner"><div><span className="eyebrow" dir="ltr">EVERY SPACE STARTS WITH A CONVERSATION</span><h2>{text(locale, 'عندك فكرة؟\nخلّينا نبنيها سوا.', 'Something in mind?\nLet’s make it happen.')}</h2></div><div><p>{text(locale, 'سواء بتبدأ من الصفر أو بتعيد تخيّل مكانك، نحب نسمع منك.', 'Starting from scratch or reimagining your space? We would love to hear from you.')}</p><SectionAnchor locale={locale} section="contact" className="button button-gold">{text(locale, 'نتكلم عن مشروعك', 'Let’s talk about your project')}</SectionAnchor></div></div></section>;
}
