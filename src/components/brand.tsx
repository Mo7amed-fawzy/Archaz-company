import { SectionAnchor } from './section-anchor';
import type { Locale } from '@/lib/i18n';

interface BrandProps {
  locale: Locale;
  footer?: boolean;
  onNavigate?: () => void;
}

export function Brand({ locale, footer = false, onNavigate }: BrandProps) {
  return (
    <SectionAnchor locale={locale} section="home" onClick={onNavigate} className={`brand${footer ? ' brand-footer' : ''}`} aria-label={locale === 'ar' ? 'أركاز — الرئيسية' : 'ARCHAZ — Home'}>
      <span className="brand-name" dir="ltr">ARCHAZ<span className="brand-period">.</span></span>
      <span className="brand-caption" dir="ltr">ARCHITECTURE · DESIGN · FIT-OUT</span>
    </SectionAnchor>
  );
}
