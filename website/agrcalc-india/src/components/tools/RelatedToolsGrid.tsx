import Link from 'next/link';
import { Calculator } from 'lucide-react';
import type { Tool } from '@/data/tools';
import type { Lang } from '@/types';
import { buildUrl } from '@/lib/utils';

interface Props { tools: Tool[]; lang: Lang; heading?: string }

const categoryColors: Record<string, string> = {
  land: 'bg-green-50 text-green-700',
  agriculture: 'bg-yellow-50 text-yellow-700',
  financial: 'bg-blue-50 text-blue-700',
  government: 'bg-orange-50 text-orange-700',
  state: 'bg-purple-50 text-purple-700',
};

export function RelatedToolsGrid({ tools, lang, heading = 'Related Tools' }: Props) {
  if (!tools.length) return null;
  return (
    <section>
      <h2 className="text-xl font-bold text-foreground mb-4 text-balance">{heading}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {tools.map((tool) => (
          <Link
            key={tool.slug}
            href={buildUrl(lang, `/tool/${tool.slug}`)}
            className={`flex items-center gap-3 p-4 rounded-xl border border-border hover:shadow-md transition-all group ${categoryColors[tool.category] || 'bg-gray-50 text-gray-700'}`}
          >
            <div className="w-8 h-8 rounded-lg bg-white/60 flex items-center justify-center shrink-0">
              <Calculator size={16} />
            </div>
            <span className="text-sm font-semibold group-hover:underline">{tool.shortName}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
