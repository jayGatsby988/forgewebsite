import './globals.css';
import type { Metadata } from 'next';
import { Bebas_Neue, Manrope } from 'next/font/google';

const display = Bebas_Neue({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-display',
  display: 'swap',
});

const sans = Manrope({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const SITE = 'https://forge-fitness.org';
const DESCRIPTION =
  'Forge is an AI fitness coach for iOS and Android. Log every set, follow a plan that adapts to you, and track nutrition, supplements and progress in one place. Now in private beta.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: 'Forge — AI fitness coach, in private beta',
    template: '%s — Forge',
  },
  description: DESCRIPTION,
  applicationName: 'Forge',
  keywords: ['Forge', 'fitness app', 'AI coach', 'workout tracker', 'adaptive training', 'nutrition tracking'],
  themeColor: '#0B0B0C',
  openGraph: {
    type: 'website',
    url: SITE,
    siteName: 'Forge',
    title: 'Forge — AI fitness coach, in private beta',
    description: DESCRIPTION,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary',
    title: 'Forge — AI fitness coach, in private beta',
    description: DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} dark`}>
      <body>{children}</body>
    </html>
  );
}
