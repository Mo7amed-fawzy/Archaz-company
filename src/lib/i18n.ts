import { notFound } from 'next/navigation';

export type Locale = 'ar' | 'en';

export interface LocalizedText {
  ar: string;
  en: string;
}

export function getLocale(value: string): Locale {
  if (value !== 'ar' && value !== 'en') notFound();
  return value;
}

export function text(locale: Locale, ar: string, en: string): string {
  return locale === 'ar' ? ar : en;
}

export const locales: Locale[] = ['ar', 'en'];
