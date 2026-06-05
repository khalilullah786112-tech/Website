'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, ChevronDown, Globe } from 'lucide-react';
import { LANGUAGES } from '@/types';
import type { Lang } from '@/types';
import { get, getTranslation, buildUrl } from '@/lib/utils';

interface Props {
  lang: Lang;
  currentPath: string;
}

export function Header({ lang, currentPath }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const t = getTranslation(lang);

  const navLinks = [
    { href: buildUrl(lang, '/'), label: get(t, 'nav.home') },
    { href: buildUrl(lang, '/tools'), label: get(t, 'nav.tools') },
    { href: buildUrl(lang, '/states'), label: get(t, 'nav.states') },
    { href: buildUrl(lang, '/blog'), label: get(t, 'nav.blog') },
    { href: buildUrl(lang, '/about'), label: get(t, 'nav.about') },
  ];

  const currentLang = LANGUAGES.find((l) => l.code === lang);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href={buildUrl(lang, '/')} className="flex items-center gap-2 shrink-0">
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
              <rect width="36" height="36" rx="8" fill="#2E7D32" />
              <path d="M18 6C18 6 10 10 10 18C10 22.4 13.6 26 18 26C22.4 26 26 22.4 26 18C26 10 18 6 18 6Z" fill="#4CAF50" />
              <path d="M18 10V26M14 14L18 10L22 14" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="10" y="26" width="16" height="3" rx="1.5" fill="#FF9800" />
            </svg>
            <span className="font-bold text-lg text-foreground leading-tight">
              AgrCalcIndia
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentPath === link.href
                    ? 'bg-primary-light text-primary'
                    : 'text-foreground hover:bg-surface hover:text-primary'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right: Language + Mobile toggle */}
          <div className="flex items-center gap-2">
            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium text-foreground hover:bg-surface border border-border"
                aria-label="Change language"
              >
                <Globe size={16} className="text-primary" />
                <span className="hidden md:inline">{currentLang?.nativeLabel}</span>
                <ChevronDown size={14} className={`transition-transform ${langOpen ? 'rotate-180' : ''}`} />
              </button>

              {langOpen && (
                <div className="absolute right-0 top-full mt-1 w-52 bg-white rounded-xl border border-border shadow-lg z-50 py-1">
                  {LANGUAGES.map((language) => (
                    <Link
                      key={language.code}
                      href={`/${language.code}${currentPath.replace(/^\/[a-z]{2}/, '') || '/'}`}
                      onClick={() => setLangOpen(false)}
                      className={`flex items-center justify-between px-4 py-2.5 text-sm hover:bg-surface transition-colors ${
                        language.code === lang ? 'text-primary font-semibold bg-primary-light' : 'text-foreground'
                      }`}
                    >
                      <span>{language.nativeLabel}</span>
                      <span className="text-xs text-muted">{language.label}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-md text-foreground hover:bg-surface"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-border py-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 text-base font-medium text-foreground hover:bg-surface hover:text-primary rounded-lg min-h-[48px] flex items-center"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
