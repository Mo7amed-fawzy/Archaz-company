import { StaticRedirect } from '@/components/static-redirect';
import { localeHome, staticExport } from '@/lib/site-path';
import { notFound, redirect } from 'next/navigation';
import { projects } from '@/lib/content';
import { getLocale } from '@/lib/i18n';

export function generateStaticParams() {
  return projects.map(project => ({ slug: project.slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: rawLocale, slug } = await params;
  const locale = getLocale(rawLocale);
  if (!projects.some(project => project.slug === slug)) notFound();
  if (staticExport) return <StaticRedirect href={`${localeHome(locale)}?project=${slug}#work`} />;
  redirect(`/${locale}?project=${slug}#work`);
}
