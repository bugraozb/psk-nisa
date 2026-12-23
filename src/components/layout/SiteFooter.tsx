import React from 'react';
import Link from 'next/link';
import { SocialLinks } from './SocialLinks';

interface SiteFooterProps {
  instagramUrl?: string | null;
  linkedinUrl?: string | null;
}

export function SiteFooter({ instagramUrl, linkedinUrl }: SiteFooterProps = {}) {
  const year = new Date().getFullYear();

  return (
    <footer
      className="dark-surface border-t"
      style={{
        backgroundColor: 'var(--surface-inverse-deep)',
        color: 'var(--text-on-dark)',
        borderColor: 'var(--border-on-dark)',
      }}
    >
      <div className="editorial-container py-14 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="text-2xl font-normal"
              style={{
                fontFamily: 'var(--font-display), Georgia, serif',
                color: 'var(--text-on-dark)',
              }}
            >
              Klinik Psikolog Nisanur Aygün
            </Link>
            <p
              className="mt-3 max-w-sm text-sm leading-relaxed"
              style={{ color: 'var(--text-on-dark-muted)' }}
            >
              BDT yönelimli yetişkin bireysel psikoterapi. Çankaya, Ankara yüz yüze ve Türkiye
              geneli online görüşmeler.
            </p>
            <div className="mt-5">
              <SocialLinks
                instagramUrl={instagramUrl}
                linkedinUrl={linkedinUrl}
                tone="dark"
              />
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-sm font-semibold" style={{ color: 'var(--color-gold)' }}>
              Sayfalar
            </p>
            <ul className="mt-3 space-y-1 text-sm">
              <li>
                <Link
                  href="/hakkimda"
                  className="inline-flex min-h-[40px] items-center hover:underline"
                  style={{ color: 'var(--text-on-dark)' }}
                >
                  Hakkımda
                </Link>
              </li>
              <li>
                <Link
                  href="/calisma-alanlari"
                  className="inline-flex min-h-[40px] items-center hover:underline"
                  style={{ color: 'var(--text-on-dark)' }}
                >
                  Çalışma Alanları
                </Link>
              </li>
              <li>
                <Link
                  href="/cankaya-bdt-terapisi"
                  className="inline-flex min-h-[40px] items-center hover:underline"
                  style={{ color: 'var(--text-on-dark)' }}
                >
                  Çankaya BDT Terapisi
                </Link>
              </li>
              <li>
                <Link
                  href="/online-psikoterapi"
                  className="inline-flex min-h-[40px] items-center hover:underline"
                  style={{ color: 'var(--text-on-dark)' }}
                >
                  Online Psikoterapi
                </Link>
              </li>
              <li>
                <Link
                  href="/yazilar"
                  className="inline-flex min-h-[40px] items-center hover:underline"
                  style={{ color: 'var(--text-on-dark)' }}
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/iletisim"
                  className="inline-flex min-h-[40px] items-center hover:underline"
                  style={{ color: 'var(--text-on-dark)' }}
                >
                  İletişim
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-sm font-semibold" style={{ color: 'var(--color-gold)' }}>
              Bilgilendirme
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  href="/gizlilik-ve-kvkk"
                  className="inline-flex min-h-[40px] items-center hover:underline"
                  style={{ color: 'var(--text-on-dark)' }}
                >
                  KVKK ve Gizlilik Aydınlatma Metni
                </Link>
              </li>
              <li className="leading-relaxed" style={{ color: 'var(--text-on-dark-muted)' }}>
                Acil psikolojik destek gerektiren durumlarda lütfen 112 Acil Yardım Hattı’na
                başvurun.
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-12 flex flex-col justify-between gap-3 border-t pb-12 pt-6 text-xs md:flex-row md:pb-0 md:pr-36"
          style={{
            borderColor: 'var(--border-on-dark)',
            color: 'var(--text-on-dark-muted)',
          }}
        >
          <p>© {year} Klinik Psikolog Nisanur Aygün. Tüm hakları saklıdır.</p>
          <p>nisaaygun.com</p>
        </div>
      </div>
    </footer>
  );
}
