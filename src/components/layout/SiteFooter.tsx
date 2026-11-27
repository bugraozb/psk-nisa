import React from 'react';
import Link from 'next/link';

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t"
      style={{
        backgroundColor: 'var(--surface-inverse)',
        color: 'var(--text-on-dark)',
        borderColor: 'var(--border-on-dark)',
      }}
    >
      <div className="editorial-container py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="text-2xl font-medium"
              style={{
                fontFamily: 'var(--font-display), Georgia, serif',
                color: 'var(--text-on-dark)',
              }}
            >
              Klinik Psikolog Nisa Aygün
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed" style={{ color: 'var(--text-on-dark-muted)' }}>
              Yetişkin bireysel psikoterapi. Ankara yüz yüze ve Türkiye geneli online görüşmeler.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-sm font-semibold" style={{ color: 'var(--color-ochre)' }}>
              Sayfalar
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/hakkimda" className="hover:underline" style={{ color: 'var(--text-on-dark)' }}>
                  Hakkımda
                </Link>
              </li>
              <li>
                <Link href="/calisma-alanlari" className="hover:underline" style={{ color: 'var(--text-on-dark)' }}>
                  Çalışma Alanları
                </Link>
              </li>
              <li>
                <Link href="/yazilar" className="hover:underline" style={{ color: 'var(--text-on-dark)' }}>
                  Yazılar
                </Link>
              </li>
              <li>
                <Link href="/iletisim" className="hover:underline" style={{ color: 'var(--text-on-dark)' }}>
                  İletişim
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-sm font-semibold" style={{ color: 'var(--color-ochre)' }}>
              Bilgilendirme
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/gizlilik-ve-kvkk" className="hover:underline" style={{ color: 'var(--text-on-dark)' }}>
                  KVKK ve Gizlilik Aydınlatma Metni
                </Link>
              </li>
              <li style={{ color: 'var(--text-on-dark-muted)' }}>
                Acil durumlarda lütfen 112 Acil Yardım Hattı’na başvurun.
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-12 flex flex-col justify-between gap-3 border-t pt-6 text-xs md:flex-row"
          style={{
            borderColor: 'var(--border-on-dark)',
            color: 'var(--text-on-dark-muted)',
          }}
        >
          <p>© {year} Klinik Psikolog Nisa Aygün. Tüm hakları saklıdır.</p>
          <p>nisaaygun.com</p>
        </div>
      </div>
    </footer>
  );
}
