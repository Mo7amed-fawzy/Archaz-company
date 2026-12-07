import { sitePath } from '@/lib/site-path';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { PageTransition } from '@/components/page-transition';
import { getLocale, locales, text } from '@/lib/i18n';
import '../globals.css';

interface LayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return locales.map(locale => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps): Promise<Metadata> {
  const locale = getLocale((await params).locale);
  const description = text(locale, 'أركاز جروب: تصميم معماري وداخلي، تنفيذ وتشطيبات وأثاث حسب الطلب. اكتشف مشاريعنا وتحدّث معنا عن مساحتك القادمة.', 'ARCHAZ Group: architecture, interior design, fit-out and bespoke furniture. Explore our projects and start a conversation about your next space.');
  return {
    metadataBase: new URL('/', process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
    title: { default: text(locale, 'أركاز | من الفكرة إلى المساحة', 'ARCHAZ | From vision to space'), template: '%s | ARCHAZ' },
    description,
    openGraph: { siteName: 'ARCHAZ Group', description, locale: locale === 'ar' ? 'ar_EG' : 'en_GB', type: 'website', images: [{ url: sitePath('/images/design/MAHWxtujk0M.jpg'), alt: 'Jonathan Villa — ARCHAZ' }] },
    twitter: { card: 'summary_large_image' },
    icons: { icon: sitePath('/icon.svg') },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const locale = getLocale((await params).locale);
  return <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}><body><a className="skip-link" href="#main-content">{text(locale, 'تخطَّ إلى المحتوى', 'Skip to content')}</a><Header locale={locale} /><main id="main-content"><PageTransition>{children}</PageTransition></main><Footer locale={locale} /></body></html>;
}
