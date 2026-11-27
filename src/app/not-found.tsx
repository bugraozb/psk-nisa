import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="icerik" className="py-20 md:py-28">
      <div className="editorial-container">
        <div
          className="mx-auto max-w-xl rounded-2xl border p-8 text-center md:p-12"
          style={{
            backgroundColor: 'var(--surface-card)',
            borderColor: 'var(--border-subtle)',
            boxShadow: 'var(--shadow-subtle)',
          }}
        >
          <p className="text-sm font-semibold" style={{ color: 'var(--accent-primary-hover)' }}>
            404
          </p>
          <h1 className="mt-2 text-3xl font-medium md:text-4xl">Aradığınız sayfa bulunamadı</h1>
          <p className="mt-4 text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Bağlantı güncellenmiş veya taşınmış olabilir. Ana sayfaya dönebilir ya da blog
            yazılarına göz atabilirsiniz.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold"
              style={{
                backgroundColor: 'var(--button-primary-bg)',
                color: 'var(--button-primary-text)',
              }}
            >
              Ana sayfaya dön
            </Link>
            <Link
              href="/yazilar"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border px-5 py-2.5 text-sm font-semibold"
              style={{
                borderColor: 'var(--border-strong)',
                color: 'var(--text-heading)',
              }}
            >
              Blog yazılarını incele
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
