import type { Metadata } from 'next';
import { Newsreader, Plus_Jakarta_Sans } from 'next/font/google';
import { SiteShell } from '@/components/layout/SiteShell';
import './globals.css';

const newsreader = Newsreader({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://nisaaygun.com'),
  title: {
    default: 'Klinik Psikolog Nisa Aygün | Ankara & Online Yetişkin Psikoterapi',
    template: '%s | Klinik Psikolog Nisa Aygün',
  },
  description:
    'Klinik Psikolog Nisa Aygün ile Ankara yüz yüze ve Türkiye geneli online yetişkin bireysel psikoterapi. Güvenli, etik ve sakin bir terapi alanı.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: 'https://nisaaygun.com',
    siteName: 'Klinik Psikolog Nisa Aygün',
    title: 'Klinik Psikolog Nisa Aygün | Ankara & Online Yetişkin Psikoterapi',
    description:
      'Ankara yüz yüze ve online yetişkin bireysel psikoterapi. İlk değerlendirme seansı için iletişime geçin.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Klinik Psikolog Nisa Aygün | Yetişkin Bireysel Psikoterapi',
    description: 'Ankara yüz yüze ve online yetişkin bireysel psikoterapi.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${newsreader.variable} ${plusJakartaSans.variable}`}>
      <body className="min-h-screen flex flex-col">
        <a href="#icerik" className="skip-link">
          Ana içeriğe geç
        </a>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
