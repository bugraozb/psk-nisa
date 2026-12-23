import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SiteShell } from '@/components/layout/SiteShell';
import { getSiteSettings } from '@/sanity/queries';
import './globals.css';

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://nisaaygun.com'),
  title: {
    default: 'Ankara Klinik Psikolog | Çankaya & Online BDT Yetişkin Psikoterapi',
    template: '%s | Ankara Klinik Psikolog & Online Psikoterapi',
  },
  description:
    'Ankara Çankaya’da yüz yüze ve Türkiye geneli online Bilişsel Davranışçı Terapi (BDT) yönelimli yetişkin bireysel psikoterapi. Kaygı, depresyon, tükenmişlik ve ilişki zorlanmaları için Klinik Psikolog Nisanur Aygün.',
  keywords: [
    'Ankara klinik psikolog',
    'Çankaya klinik psikolog',
    'Ankara yetişkin psikoterapi',
    'BDT terapisti Ankara',
    'Bilişsel Davranışçı Terapi Ankara',
    'online psikoterapi',
    'online klinik psikolog',
    'kaygı terapisi Ankara',
    'yetişkin bireysel psikoterapi',
  ],
  alternates: {
    canonical: '/',
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: 'https://nisaaygun.com',
    siteName: 'Ankara Klinik Psikolog — Nisanur Aygün',
    title: 'Ankara Klinik Psikolog | Çankaya & Online BDT Yetişkin Psikoterapi',
    description:
      'Ankara Çankaya yüz yüze ve online BDT yönelimli yetişkin bireysel psikoterapi. İlk değerlendirme seansı için iletişime geçin.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ankara Klinik Psikolog | Çankaya & Online Yetişkin Psikoterapi',
    description:
      'Ankara Çankaya yüz yüze ve online BDT yönelimli yetişkin bireysel psikoterapi.',
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();

  return (
    <html lang="tr" className={`${cormorantGaramond.variable} ${plusJakartaSans.variable}`}>
      <body className="min-h-screen flex flex-col">
        <a href="#icerik" className="skip-link">
          Ana içeriğe geç
        </a>
        <SiteShell
          instagramUrl={settings.instagramUrl}
          linkedinUrl={settings.linkedinUrl}
          whatsappNumber={settings.whatsappNumber}
          whatsappPrefill={settings.whatsappPrefill}
        >
          {children}
        </SiteShell>
        <Analytics />
      </body>
    </html>
  );
}
