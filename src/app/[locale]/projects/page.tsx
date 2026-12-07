import { StaticRedirect } from '@/components/static-redirect';
import { localeHome, staticExport } from '@/lib/site-path';
import { redirect } from 'next/navigation';
import { getLocale } from '@/lib/i18n';

interface ProjectsPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ division?: string }>;
}

export default async function ProjectsPage({ params, searchParams }: ProjectsPageProps) {
  const locale = getLocale((await params).locale);
  if (staticExport) return <StaticRedirect href={`${localeHome(locale)}#work`} preserveDivision />;
  const search = await searchParams;
  const division = search.division === 'design' || search.division === 'execution' ? search.division : undefined;
  redirect(`/${locale}${division ? `?division=${division}` : ''}#work`);
}
