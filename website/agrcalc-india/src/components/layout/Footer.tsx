import Link from 'next/link';
import { Sprout, Phone, Mail, MapPin } from 'lucide-react';
import type { Lang } from '@/types';
import { get, getTranslation, buildUrl } from '@/lib/utils';

interface Props { lang: Lang }

export function Footer({ lang }: Props) {
  const t = getTranslation(lang);

  const toolLinks = [
    { label: 'Acre to Bigha', href: buildUrl(lang, '/tool/acre-to-bigha') },
    { label: 'Acre to Hectare', href: buildUrl(lang, '/tool/acre-to-hectare') },
    { label: 'Fertilizer Calculator', href: buildUrl(lang, '/tool/fertilizer-calculator') },
    { label: 'Crop Profit Calculator', href: buildUrl(lang, '/tool/crop-profit-calculator') },
    { label: 'PM Kisan Eligibility', href: buildUrl(lang, '/tool/pm-kisan-eligibility-checker') },
    { label: 'Agri Loan EMI', href: buildUrl(lang, '/tool/agriculture-loan-emi-calculator') },
  ];

  const pageLinks = [
    { label: get(t, 'nav.home'), href: buildUrl(lang, '/') },
    { label: get(t, 'nav.tools'), href: buildUrl(lang, '/tools') },
    { label: get(t, 'nav.states'), href: buildUrl(lang, '/states') },
    { label: get(t, 'nav.blog'), href: buildUrl(lang, '/blog') },
    { label: get(t, 'nav.about'), href: buildUrl(lang, '/about') },
    { label: get(t, 'nav.contact'), href: buildUrl(lang, '/contact') },
  ];

  const stateLinks = [
    { label: 'Uttar Pradesh', href: buildUrl(lang, '/state/uttar-pradesh') },
    { label: 'Bihar', href: buildUrl(lang, '/state/bihar') },
    { label: 'Punjab', href: buildUrl(lang, '/state/punjab') },
    { label: 'Maharashtra', href: buildUrl(lang, '/state/maharashtra') },
    { label: 'Rajasthan', href: buildUrl(lang, '/state/rajasthan') },
    { label: 'Gujarat', href: buildUrl(lang, '/state/gujarat') },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main footer */}
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href={buildUrl(lang, '/')} className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center">
                <Sprout size={20} className="text-white" />
              </div>
              <span className="text-white font-bold text-lg">AgrCalcIndia</span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed text-pretty mb-4">
              {get(t, 'footer.description')}
            </p>
            <div className="space-y-2 text-sm">
              <a href="mailto:contact@agrcalcindia.com" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                <Mail size={14} /> contact@agrcalcindia.com
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">{get(t, 'footer.quick_links')}</h3>
            <ul className="space-y-2">
              {pageLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-white hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={buildUrl(lang, '/privacy-policy')} className="text-sm text-gray-400 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Tools */}
          <div>
            <h3 className="text-white font-semibold mb-4">Popular Tools</h3>
            <ul className="space-y-2">
              {toolLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* States */}
          <div>
            <h3 className="text-white font-semibold mb-4">State Tools</h3>
            <ul className="space-y-2">
              {stateLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={buildUrl(lang, '/states')} className="text-sm text-accent hover:underline font-medium">
                  All 20 States →
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="container py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <p>{get(t, 'footer.copyright')}</p>
          <p>{get(t, 'footer.disclaimer')}</p>
        </div>
      </div>
    </footer>
  );
}
