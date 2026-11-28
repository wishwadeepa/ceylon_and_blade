import type { Metadata } from 'next';
import { DM_Sans, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { AppProviders } from '@/components/AppProviders';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { BagDrawer } from '@/components/BagDrawer';
import { ScrollProgressBar } from '@/components/MotionPrimitives';
import { RouteCurtain } from '@/components/RouteCurtain';
import { EditorialCursor } from '@/components/EditorialCursor';
import { salonConfig } from '@/data/siteConfig';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: `${salonConfig.brandName} — Modern Barbershop in Colombo`,
    template: `%s · ${salonConfig.brandName}`,
  },
  description:
    'Modern editorial barbershop and apothecary in Colombo, Sri Lanka. Precision scissor cuts, tapered fades, hot-towel shaves, and small-batch grooming goods.',
  openGraph: {
    title: `${salonConfig.brandName} — Colombo, Sri Lanka`,
    description:
      'Precision craft for hair and beard in Cinnamon Gardens, Colombo 07.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#F7F3EC] text-[#1A1512] selection:bg-[#B85D32] selection:text-[#F5EFE6]">
        <AppProviders>
          <ScrollProgressBar />
          <EditorialCursor />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-[#B85D32] focus:text-[#F5EFE6] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium"
          >
            Skip to main content
          </a>
          <SiteHeader />
          <main id="main-content" className="flex-1">
            <RouteCurtain>{children}</RouteCurtain>
          </main>
          <SiteFooter />
          <BagDrawer />
        </AppProviders>
      </body>
    </html>
  );
}
