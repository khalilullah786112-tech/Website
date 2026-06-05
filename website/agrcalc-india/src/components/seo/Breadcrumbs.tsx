import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';
import type { Lang } from '@/types';
import { buildUrl } from '@/lib/utils';

interface BreadcrumbItem { label: string; href?: string }

interface Props {
  lang: Lang;
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ lang, items }: Props) {
  const allItems = [{ label: 'Home', href: buildUrl(lang, '/') }, ...items];

  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm text-muted flex-wrap">
      {allItems.map((item, i) => (
        <span key={i} className="flex items-center gap-1">
          {i > 0 && <ChevronRight size={13} className="text-gray-400 shrink-0" />}
          {item.href && i < allItems.length - 1 ? (
            <Link href={item.href} className="hover:text-primary transition-colors">
              {i === 0 ? <Home size={14} /> : item.label}
            </Link>
          ) : (
            <span className={i === allItems.length - 1 ? 'text-foreground font-medium' : ''}>
              {i === 0 ? <Home size={14} /> : item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
