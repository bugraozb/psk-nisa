import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getWorkingAreaBySlug, WORKING_AREAS } from '@/content/areas';
import { getPosts, getSiteSettings } from '@/sanity/queries';
import { buildBreadcrumbJsonLd, serializeJsonLd } from '@/lib/seo';
import { buildWhatsAppHref } from '@/lib/whatsapp';
import { CalmReveal, TactileLinkButton } from '@/components/motion/MotionPrimitives';

export const revalidate = 60;

export function generateStaticParams() {
  return WORKING_AREAS.map((area) => ({ slug: area.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = getWorkingAreaBySlug(slug);
  if (!area) {
    return { title: 'Çalışma alanı bulunamadı' };
  }

  return {
    title: area.seoTitle,
    description: area.seoDescription,
    alternates: { canonical: `/calisma-alanlari/${area.id}` },
    openGraph: {
      title: area.seoTitle,
      description: area.seoDescription,
      url: `https://nisaaygun.com/calisma-alanlari/${area.id}`,
    },
  };
}

export default async function WorkingAreaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getWorkingAreaBySlug(slug);
  if (!area) {
    notFound();
  }

  const [settings, relatedPosts] = await Promise.all([
    getSiteSettings(),
    getPosts(area.relatedCategorySlug),
  ]);

  const whatsapp = buildWhatsAppHref(settings.whatsappNumber, settings.whatsappPrefill);
  const otherAreas = WORKING_AREAS.filter((item) => item.id !== area.id);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Ana Sayfa', url: 'https://nisaaygun.com' },
    { name: 'Çalışma Alanları', url: 'https://nisaaygun.com/calisma-alanlari' },
    { name: area.title, url: `https://nisaaygun.com/calisma-alanlari/${area.id}` },
  ]);

  return (
    <main id="icerik" className="py-14 md:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />

      <div className="editorial-container">
        <nav aria-label="İçerik yolu" className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          <Link href="/" className="hover:underline underline-offset-4">
            Ana Sayfa
          </Link>
          <span className="mx-2" aria-hidden="true">
            /
          </span>
          <Link href="/calisma-alanlari" className="hover:underline underline-offset-4">
            Çalışma Alanları
          </Link>
        </nav>

        <div className="mt-6 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <CalmReveal className="lg:col-span-8">
            <h1 className="text-3xl font-medium leading-tight sm:text-4xl md:text-5xl">
              {area.title}
            </h1>
            <p
              className="prose-measure mt-5 text-lg leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              {area.summary}
            </p>

            <section className="mt-10">
              <h2 className="text-2xl font-medium md:text-3xl">
                Bu alanda sık karşılaşılan deneyimler
              </h2>
              <ul className="mt-5 space-y-3 text-base leading-relaxed">
                {area.commonExperiences.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-xl border px-5 py-4"
                    style={{
                      backgroundColor: 'var(--surface-card)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: 'var(--color-terracotta)' }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-10">
              <h2 className="text-2xl font-medium md:text-3xl">
                Bilişsel Davranışçı Terapi (BDT) ile nasıl çalışılır?
              </h2>
              <p
                className="prose-measure mt-4 text-base leading-[1.8]"
                style={{ color: 'var(--text-primary)' }}
              >
                {area.howBdtHelps}
              </p>
              <p
                className="prose-measure mt-4 text-base leading-[1.8]"
                style={{ color: 'var(--text-secondary)' }}
              >
                Görüşmeler Ankara Çankaya’da yüz yüze veya Türkiye ve yurt dışından online olarak
                düzenli bireysel seanslar şeklinde yürütülür.
              </p>
            </section>

            {relatedPosts.length > 0 && (
              <section className="mt-12 border-t pt-10" style={{ borderColor: 'var(--border-subtle)' }}>
                <h2 className="text-2xl font-medium">İlgili blog yazıları</h2>
                <div className="mt-5 space-y-4">
                  {relatedPosts.slice(0, 2).map((post) => (
                    <Link
                      key={post.slug}
                      href={`/yazilar/${post.slug}`}
                      className="block rounded-xl border p-5 transition-transform duration-150 hover:-translate-y-0.5"
                      style={{
                        backgroundColor: 'var(--surface-subtle)',
                        borderColor: 'var(--border-subtle)',
                      }}
                    >
                      <p className="text-lg font-medium" style={{ color: 'var(--text-heading)' }}>
                        {post.title}
                      </p>
                      <p className="mt-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {post.excerpt}
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </CalmReveal>

          <aside className="space-y-6 lg:col-span-4">
            <div
              className="rounded-2xl border p-6 md:p-7"
              style={{
                backgroundColor: 'var(--surface-sage)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <h2 className="text-2xl font-medium">İlk değerlendirme seansı</h2>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                Ankara Çankaya’da yüz yüze veya online bireysel psikoterapi için doğrudan ilk
                değerlendirme seansı planlayabilirsiniz.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <TactileLinkButton href="/iletisim" variant="primary" className="w-full">
                  İletişim Formuna Git
                </TactileLinkButton>
                <TactileLinkButton
                  href={whatsapp.href}
                  external={whatsapp.isExternal}
                  variant="secondary"
                  className="w-full"
                >
                  WhatsApp&apos;tan Yazın
                </TactileLinkButton>
              </div>
            </div>

            <div
              className="rounded-2xl border p-6"
              style={{
                backgroundColor: 'var(--surface-card)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <p className="text-sm font-semibold" style={{ color: 'var(--text-heading)' }}>
                Diğer çalışma alanları
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {otherAreas.map((other) => (
                  <li key={other.id}>
                    <Link
                      href={`/calisma-alanlari/${other.id}`}
                      className="underline-offset-4 hover:underline"
                      style={{ color: 'var(--accent-primary-hover)' }}
                    >
                      {other.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
