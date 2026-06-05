import Link from 'next/link';
import {
  Ruler, Calculator, TrendingUp, Droplets, Sprout, IndianRupee,
  CheckCircle, CreditCard, BarChart2, Scale, Cow, Leaf
} from 'lucide-react';
import type { Lang } from '@/types';
import { get, getTranslation, buildUrl } from '@/lib/utils';
import { getPopularTools } from '@/data/tools';
import { ArrowRight } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Ruler, Calculator, TrendingUp, Droplets, Sprout, IndianRupee,
  CheckCircle, CreditCard, BarChart2, Scale, Cow, Leaf,
  MapPin: Ruler, SquareDashedBottom: Ruler, Bug: Ruler, Wheat: Ruler,
  Bird: Ruler, PiggyBank: CreditCard, Shield: CheckCircle, Gift: CheckCircle,
  Tractor: Calculator,
};

interface Props { lang: Lang }

export function PopularToolsSection({ lang }: Props) {
  const t = getTranslation(lang);
  const popular = getPopularTools().slice(0, 9);

  return (
    <section className="py-12">
      <div className="container">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="section-heading">{get(t, 'sections.popular_tools')}</h2>
            <p className="section-subheading">{get(t, 'sections.popular_tools_desc')}</p>
          </div>
          <Link
            href={buildUrl(lang, '/tools')}
            className="hidden md:flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
          >
            View All <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {popular.map((tool) => {
            const Icon = iconMap[tool.icon] || Calculator;
            const categoryColors: Record<string, string> = {
              land: 'bg-green-100 text-green-700',
              agriculture: 'bg-yellow-100 text-yellow-700',
              financial: 'bg-blue-100 text-blue-700',
              government: 'bg-orange-100 text-orange-700',
            };
            const colorClass = categoryColors[tool.category] || 'bg-gray-100 text-gray-700';

            return (
              <Link
                key={tool.slug}
                href={buildUrl(lang, `/tool/${tool.slug}`)}
                className="card p-5 flex items-start gap-4 group"
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${colorClass}`}>
                  <Icon size={22} />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors text-sm leading-snug mb-1 text-balance">
                    {tool.name}
                  </h3>
                  <p className="text-xs text-muted line-clamp-2 text-pretty">{tool.description}</p>
                  <div className="mt-2">
                    <span className={`badge text-xs ${colorClass}`}>
                      {tool.fromUnit} → {tool.toUnit}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-6 text-center md:hidden">
          <Link href={buildUrl(lang, '/tools')} className="btn-secondary text-sm py-2.5">
            View All Tools <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
