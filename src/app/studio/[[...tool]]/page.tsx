import Link from 'next/link';
import type { Metadata } from 'next';
import { isSanityConfigured } from '@/sanity/env';
import { StudioClient } from './StudioClient';

export const metadata: Metadata = {
  title: 'İçerik Yönetimi',
  robots: { index: false, follow: false },
};

export default function StudioPage() {
  if (!isSanityConfigured()) {
    return (
      <main id="icerik" className="editorial-container py-20">
        <div
          className="max-w-2xl rounded-xl border p-8 md:p-10"
          style={{
            backgroundColor: 'var(--surface-card)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <h1 className="text-3xl font-medium">Sanity Yönetim Paneli Kurulumu</h1>
          <p className="mt-4" style={{ color: 'var(--text-secondary)' }}>
            Blog yazıları ve temel site ayarlarını yönetmek için ücretsiz Sanity projenizi
            bağlamanız gerekir. Proje kimliğini eklediğinizde bu sayfa otomatik olarak yönetim
            paneline dönüşür.
          </p>
          <ol
            className="mt-6 list-decimal space-y-2 pl-5 text-sm"
            style={{ color: 'var(--text-primary)' }}
          >
            <li>sanity.io üzerinden ücretsiz bir proje oluşturun ve Project ID değerini alın.</li>
            <li>
              <code>.env.local</code> (ve Vercel Environment Variables) içine{' '}
              <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> ve{' '}
              <code>NEXT_PUBLIC_SANITY_DATASET=production</code> değişkenlerini ekleyin.
            </li>
            <li>
              Sanity CORS ayarlarına <code>https://nisaaygun.com</code> ve{' '}
              <code>http://localhost:3000</code> adreslerini ekleyin.
            </li>
          </ol>
          <div className="mt-8">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-medium"
              style={{
                backgroundColor: 'var(--button-primary-bg)',
                color: 'var(--button-primary-text)',
              }}
            >
              Ana sayfaya dön
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return <StudioClient />;
}
