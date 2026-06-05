import Link from 'next/link';
import { MapPin } from 'lucide-react';
import type { Lang } from '@/types';
import { get, getTranslation, buildUrl } from '@/lib/utils';
import { statesData } from '@/data/states';

interface Props { lang: Lang }

export function StateSelectorSection({ lang }: Props) {
  const t = getTranslation(lang);

  return (
    <section className="py-12 bg-surface">
      <div className="container">
        <div className="text-center mb-8">
          <h2 className="section-heading">{get(t, 'sections.select_state')}</h2>
          <p className="section-subheading">{get(t, 'sections.state_tools_desc')}</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {statesData.map((state) => (
            <Link
              key={state.slug}
              href={buildUrl(lang, `/state/${state.slug}`)}
              className="flex items-center gap-2 p-3 bg-white rounded-xl border border-border hover:border-primary hover:shadow-md hover:text-primary transition-all group"
            >
              <div className="w-8 h-8 rounded-lg bg-primary-light flex items-center justify-center shrink-0">
                <MapPin size={14} className="text-primary" />
              </div>
              <span className="text-sm font-medium text-foreground group-hover:text-primary leading-tight">{state.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
