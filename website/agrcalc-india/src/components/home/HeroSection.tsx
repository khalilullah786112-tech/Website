import Link from 'next/link';
import { ArrowRight, Calculator, TrendingUp } from 'lucide-react';
import type { Lang } from '@/types';
import { get, getTranslation, buildUrl } from '@/lib/utils';

interface Props { lang: Lang }

export function HeroSection({ lang }: Props) {
  const t = getTranslation(lang);

  return (
    <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-16 md:py-24">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          {/* Trust badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 text-sm font-medium mb-6 border border-white/20">
            <span className="w-2 h-2 rounded-full bg-green-300 animate-pulse" />
            Free • No Registration • All Languages
          </div>

          <h1 className="text-3xl md:text-5xl font-bold text-balance leading-tight mb-4">
            {get(t, 'hero.headline')}
          </h1>
          <p className="text-lg md:text-xl text-green-100 text-pretty mb-8 max-w-2xl mx-auto">
            {get(t, 'hero.subheadline')}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href={buildUrl(lang, '/tool/acre-to-bigha')}
              className="inline-flex items-center justify-center gap-2 bg-white text-primary font-bold px-7 py-3.5 rounded-xl hover:bg-green-50 transition-colors text-base"
            >
              <Calculator size={20} />
              {get(t, 'hero.cta_primary')}
            </Link>
            <Link
              href={buildUrl(lang, '/tools')}
              className="inline-flex items-center justify-center gap-2 border-2 border-white text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-white/10 transition-colors text-base"
            >
              {get(t, 'hero.cta_secondary')}
              <ArrowRight size={18} />
            </Link>
          </div>

          {/* Quick stats */}
          <div className="mt-12 grid grid-cols-3 gap-4 max-w-lg mx-auto">
            {[
              { value: '100+', label: 'Agriculture Tools' },
              { value: '20', label: 'States Covered' },
              { value: '9', label: 'Languages' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-xs md:text-sm text-green-200 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
