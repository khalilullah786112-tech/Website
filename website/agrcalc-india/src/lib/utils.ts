import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { Lang } from '@/types';

import enTranslations from '@/data/translations/en.json';
import hiTranslations from '@/data/translations/hi.json';
import urTranslations from '@/data/translations/ur.json';
import bnTranslations from '@/data/translations/bn.json';
import mrTranslations from '@/data/translations/mr.json';
import guTranslations from '@/data/translations/gu.json';
import paTranslations from '@/data/translations/pa.json';
import taTranslations from '@/data/translations/ta.json';
import teTranslations from '@/data/translations/te.json';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(value: number, decimals = 4): string {
  if (isNaN(value)) return '0';
  const rounded = parseFloat(value.toFixed(decimals));
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: decimals }).format(rounded);
}

const translationMap: Record<Lang, Record<string, unknown>> = {
  en: enTranslations as Record<string, unknown>,
  hi: hiTranslations as Record<string, unknown>,
  ur: urTranslations as Record<string, unknown>,
  bn: bnTranslations as Record<string, unknown>,
  mr: mrTranslations as Record<string, unknown>,
  gu: guTranslations as Record<string, unknown>,
  pa: paTranslations as Record<string, unknown>,
  ta: taTranslations as Record<string, unknown>,
  te: teTranslations as Record<string, unknown>,
};

export function getTranslation(lang: Lang): Record<string, unknown> {
  return translationMap[lang] ?? translationMap['en'];
}

export function get(obj: Record<string, unknown>, path: string, fallback = ''): string {
  const keys = path.split('.');
  let current: unknown = obj;
  for (const key of keys) {
    if (current && typeof current === 'object' && key in (current as object)) {
      current = (current as Record<string, unknown>)[key];
    } else {
      return fallback;
    }
  }
  return typeof current === 'string' ? current : fallback;
}

export function buildUrl(lang: Lang, path: string): string {
  return `/${lang}${path.startsWith('/') ? path : '/' + path}`;
}

export function getHreflangLinks(path: string): { lang: Lang; url: string }[] {
  const langs: Lang[] = ['en', 'hi', 'ur', 'bn', 'mr', 'gu', 'pa', 'ta', 'te'];
  return langs.map((lang) => ({ lang, url: buildUrl(lang, path) }));
}

export function slugify(text: string): string {
  return text.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
}

export function calculateConversion(value: number, factor: number): number {
  if (isNaN(value) || value < 0) return 0;
  return value * factor;
}
