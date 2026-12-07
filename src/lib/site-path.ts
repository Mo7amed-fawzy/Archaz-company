export const staticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === 'true';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export function sitePath(path: string): string {
  return `${basePath}${path}`;
}

export function localeHome(locale: string): string {
  return sitePath(`/${locale}${staticExport ? '/' : ''}`);
}
