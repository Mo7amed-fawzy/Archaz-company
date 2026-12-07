import { StaticRedirect } from '@/components/static-redirect';
import { localeHome, staticExport } from '@/lib/site-path';
import { notFound, redirect } from 'next/navigation';
import { getLocale } from '@/lib/i18n';

export function generateStaticParams() {
  return [{ division: 'design' }, { division: 'execution' }];
}

export default async function ServicePage({ params }: { params: Promise<{ locale: string; division: string }> }) {
  const { locale: rawLocale, division } = await params;
  const locale = getLocale(rawLocale);
  if (division !== 'design' && division !== 'execution') notFound();
  if (staticExport) return <StaticRedirect href={`${localeHome(locale)}#${division}`} />;
  redirect(`/${locale}#${division}`);
}
