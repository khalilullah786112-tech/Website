import Link from 'next/link';
import { CheckCircle, IndianRupee, Shield, Gift } from 'lucide-react';
import type { Lang } from '@/types';
import { get, getTranslation, buildUrl } from '@/lib/utils';
import { governmentTools } from '@/data/tools';

interface Props { lang: Lang }

const govIcons = [CheckCircle, IndianRupee, Shield, Gift];

export function GovernmentToolsSection({ lang }: Props) {
  const t = getTranslation(lang);

  return (
    <section className="py-12 bg-gradient-to-br from-orange-50 to-amber-50">
      <div className="container">
        <div className="text-center mb-8">
          <span className="badge badge-orange mb-3">Government Schemes</span>
          <h2 className="section-heading">{get(t, 'sections.govt_tools')}</h2>
          <p className="section-subheading">{get(t, 'sections.govt_tools_desc')}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {governmentTools.map((tool, i) => {
            const Icon = govIcons[i] || CheckCircle;
            return (
              <Link
                key={tool.slug}
                href={buildUrl(lang, `/tool/${tool.slug}`)}
                className="bg-white rounded-2xl border border-orange-100 p-6 hover:shadow-lg hover:border-accent transition-all group h-full flex flex-col"
              >
                <div className="w-12 h-12 rounded-2xl bg-orange-100 flex items-center justify-center mb-4">
                  <Icon size={24} className="text-orange-600" />
                </div>
                <h3 className="font-bold text-foreground group-hover:text-orange-600 transition-colors mb-2 text-balance leading-snug flex-1">
                  {tool.name}
                </h3>
                <p className="text-sm text-muted text-pretty mt-auto">
                  {tool.description.slice(0, 80)}…
                </p>
                <div className="mt-4 text-sm font-semibold text-accent flex items-center gap-1">
                  Check Now →
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
