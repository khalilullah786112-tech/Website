import { Wrench, MapPin, Globe, Heart, Zap } from 'lucide-react';
import type { Lang } from '@/types';
import { get, getTranslation } from '@/lib/utils';

interface Props { lang: Lang }

export function TrustSection({ lang }: Props) {
  const t = getTranslation(lang);

  const trustItems = [
    { icon: Wrench, value: '100+', label: get(t, 'trust.tools_count'), color: 'text-primary bg-primary-light' },
    { icon: MapPin, value: '20', label: get(t, 'trust.states_count'), color: 'text-blue-600 bg-blue-100' },
    { icon: Globe, value: '9', label: get(t, 'trust.languages_count'), color: 'text-purple-600 bg-purple-100' },
    { icon: Heart, value: '✓', label: get(t, 'trust.farmer_friendly'), color: 'text-rose-600 bg-rose-100' },
    { icon: Zap, value: '⚡', label: get(t, 'trust.fast_calc'), color: 'text-accent bg-orange-100' },
  ];

  return (
    <section className="py-10 bg-white border-y border-border">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {trustItems.map((item) => (
            <div key={item.label} className="flex flex-col items-center text-center p-4">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${item.color}`}>
                <item.icon size={22} />
              </div>
              <div className="text-lg font-bold text-foreground">{item.value}</div>
              <div className="text-xs text-muted mt-1 text-balance">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
