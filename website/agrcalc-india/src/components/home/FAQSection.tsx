'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { Lang } from '@/types';
import { get, getTranslation } from '@/lib/utils';

interface Props { lang: Lang }

export function FAQSection({ lang }: Props) {
  const t = getTranslation(lang);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = t.faq_items as { q: string; a: string }[] || [
    { q: 'Are these calculators accurate?', a: 'Yes. All calculators use verified conversion factors from ICAR and state agriculture departments.' },
    { q: 'Is AgrCalcIndia free?', a: 'Yes, completely free with no registration required.' },
    { q: 'Which languages are supported?', a: 'English, Hindi, Urdu, Bengali, Marathi, Gujarati, Punjabi, Tamil, and Telugu.' },
    { q: 'Why does bigha differ by state?', a: 'Bigha was never standardized nationally. Use our state-specific converters for accurate regional measurements.' },
    { q: 'How do I find state-specific tools?', a: 'Use the State Selector on the homepage or navigate to States menu for your state-specific land converters.' },
    { q: 'Can I use these tools offline?', a: 'An internet connection is currently required. A PWA offline version is in development.' },
  ];

  return (
    <section className="py-12 bg-surface">
      <div className="container">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="section-heading">{get(t, 'sections.faq')}</h2>
          </div>

          <div className="space-y-3">
            {faqs.map((item, i) => (
              <div key={i} className="bg-white rounded-xl border border-border overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left font-semibold text-foreground hover:text-primary transition-colors min-h-[56px]"
                  aria-expanded={openIndex === i}
                >
                  <span className="text-balance pr-4">{item.q}</span>
                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-primary transition-transform ${openIndex === i ? 'rotate-180' : ''}`}
                  />
                </button>
                {openIndex === i && (
                  <div className="px-5 pb-5 text-sm text-muted leading-relaxed text-pretty border-t border-border pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
