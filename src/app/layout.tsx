import type { Metadata } from 'next';
import { DM_Sans, Playfair_Display } from 'next/font/google';
import { themeInitializationScript } from '@/lib/theme';
import './globals.css';
import './themes.css';

const display = Playfair_Display({ subsets: ['latin'], weight: ['700', '900'], style: 'normal', display: 'swap', variable: '--font-display' });
const displayItalic = Playfair_Display({ subsets: ['latin'], weight: '700', style: 'italic', display: 'swap', variable: '--font-display-italic', preload: false });
const body = DM_Sans({ subsets: ['latin'], weight: ['300', '400', '500', '600'], display: 'swap', variable: '--font-sans' });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Sakindu Nivein Rathnasiri — Data, Software & Intelligent Systems',
  description: 'The portfolio of Sakindu Nivein Rathnasiri. Data Science graduate, Oracle Fusion technical professional, software developer, and trustworthy AI researcher based in Sri Lanka.',
  applicationName: 'Sakindu Nivein — Portfolio',
  authors: [{ name: 'Sakindu Nivein Rathnasiri' }],
  openGraph: {
    title: 'Sakindu Nivein Rathnasiri',
    description: 'Turning complex data and business workflows into practical software, automation, and intelligent systems.',
    type: 'website', locale: 'en_US', siteName: 'Sakindu Nivein — Portfolio',
  },
  twitter: { card: 'summary', title: 'Sakindu Nivein Rathnasiri', description: 'Data. Software. Intelligent systems. A personal portfolio from Sri Lanka.' },
  // Preserve the existing indexing preference; enable when the public launch is ready.
  robots: { index: false, follow: false },
  icons: { icon: '/icon.svg' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning className={`${display.variable} ${displayItalic.variable} ${body.variable}`}><head><script dangerouslySetInnerHTML={{__html: themeInitializationScript}}/></head><body>{children}</body></html>;
}
