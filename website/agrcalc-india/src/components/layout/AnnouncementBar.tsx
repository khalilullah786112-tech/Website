import Link from 'next/link';
import type { Lang } from '@/types';
import { get, getTranslation, buildUrl } from '@/lib/utils';

interface Props { lang: Lang }

export function AnnouncementBar({ lang }: Props) {
  const t = getTranslation(lang);
  const text = get(t, 'announcement');
  return (
    <div className="bg-primary text-white text-center py-2 px-4 text-sm font-medium">
      <Link href={buildUrl(lang, '/tool/pm-kisan-eligibility-checker')} className="hover:underline">
        {text}
      </Link>
    </div>
  );
}
