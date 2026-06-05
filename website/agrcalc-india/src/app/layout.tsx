import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'AgrCalcIndia — Free Agriculture Calculators for Indian Farmers',
    template: '%s | AgrCalcIndia',
  },
  description:
    'Free agriculture calculators, land unit converters (Bigha, Acre, Hectare), crop profit tools, fertilizer calculators, and PM Kisan scheme guides. Available in 9 Indian languages for all states.',
  metadataBase: new URL('https://agrcalcindia.com'),
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/icons/icon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/icons/icon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/icons/apple-touch-icon.png',
  },
  themeColor: '#2E7D32',
  category: 'Agriculture',
  creator: 'AgrCalcIndia',
  publisher: 'AgrCalcIndia',
  keywords: ['agriculture calculator', 'land converter', 'Indian farmers', 'bigha to acre', 'crop profit', 'PM Kisan', 'fertilizer calculator', 'farming tools India'],
  openGraph: {
    siteName: 'AgrCalcIndia',
    type: 'website',
    locale: 'en_IN',
  },
  twitter: { card: 'summary_large_image', site: '@AgrCalcIndia', creator: '@AgrCalcIndia' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Lang/dir are set by the [lang] layout on <html> via Next.js metadata API.
  // This root layout is intentionally minimal.
  return children as React.ReactElement;
}
