import { StaticRedirect } from '@/components/static-redirect';
import { localeHome, staticExport } from '@/lib/site-path';
import { redirect } from 'next/navigation';
import { getLocale } from '@/lib/i18n';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const locale = getLocale((await params).locale);
  if (staticExport) return <StaticRedirect href={`${localeHome(locale)}#privacy`} />;
  redirect(`/${locale}#privacy`);
}
