// app/layout.tsx
import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Archivo_Black, Inter, JetBrains_Mono } from 'next/font/google';
import '../styles/tokens.css';
import './globals.css';
import { SmoothScrollProvider } from '@/components/layout/SmoothScrollProvider';
import { ScrollProgressBar } from '@/components/layout/ScrollProgressBar';
import { PageTransition } from '@/components/layout/PageTransition';
import { CustomCursor } from '@/components/layout/CustomCursor';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { MobileStickyBar } from '@/components/layout/MobileStickyBar';
import { site } from '@/content/site';

const archivoBlack = Archivo_Black({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-archivo-black',
  display: 'swap',
  preload: true,
});

const inter = Inter({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
});

const jetbrainsMono = JetBrains_Mono({
  weight: ['500'],
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  preload: true,
});

const gaId = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Indograce Projects — Pre-Engineered Steel Buildings Kerala',
    template: '%s · Indograce Projects',
  },
  description:
    'PEB construction company in Trivandrum, Kerala. Pre-engineered steel buildings, steel homes, roofing contractors and customized interiors from Thonnakkal.',
  keywords: [
    'pre-engineered steel buildings Kerala',
    'PEB construction company in Trivandrum',
    'best roofing contractors in Trivandrum',
    'steel structure contractors Trivandrum',
  ],
  authors: [{ name: 'Indograce Projects' }],
  creator: 'Indograce Projects',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: site.url,
    siteName: site.name,
    title: 'Indograce Projects — Forged in Steel · Trivandrum, Kerala',
    description: site.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Indograce Projects — Forged in Steel',
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#F4F6FC',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${archivoBlack.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-[#F4F6FC] text-[#0B1536] antialiased">
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
            </Script>
          </>
        )}

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-5 focus:py-2.5 focus:rounded-full focus:bg-[#E5232E] focus:text-white focus:font-semibold"
        >
          Skip to main content
        </a>

        <SmoothScrollProvider>
          <ScrollProgressBar />
          <PageTransition />
          <CustomCursor />
          <Header />
          <main id="main-content" className="relative z-10">
            {children}
          </main>
          <Footer />
          <FloatingWhatsApp />
          <MobileStickyBar />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
