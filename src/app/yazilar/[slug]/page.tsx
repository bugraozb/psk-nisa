import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getPostBySlug, getSiteSettings } from '@/sanity/queries';
import { PortableTextRenderer } from '@/components/blog/PortableTextRenderer';
import { buildBlogPostingJsonLd, buildBreadcrumbJsonLd, serializeJsonLd } from '@/lib/seo';
import { buildWhatsAppHref } from '@/lib/whatsapp';
import { TactileLinkButton } from '@/components/motion/MotionPrimitives';

export const revalidate = 60;

function formatTurkishDate(isoDate: string): string {
  try {
    return new Intl.DateTimeFormat('tr-TR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(isoDate));
  } catch {
    return isoDate;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) {
    return { title: 'Yazı bulunamadı' };
  }

  return {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    alternates: { canonical: `/yazilar/${post.slug}` },
    openGraph: {
      type: 'article',
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.excerpt,
      publishedTime: post.publishedAt,
      ...(post.coverImageUrl ? { images: [{ url: post.coverImageUrl }] } : {}),
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, settings] = await Promise.all([getPostBySlug(slug), getSiteSettings()]);

  if (!post) {
    notFound();
  }

  const whatsapp = buildWhatsAppHref(settings.whatsappNumber, settings.whatsappPrefill);
  const articleJsonLd = buildBlogPostingJsonLd(post);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Ana Sayfa', url: 'https://nisaaygun.com' },
    { name: 'Yazılar', url: 'https://nisaaygun.com/yazilar' },
    { name: post.title, url: `https://nisaaygun.com/yazilar/${post.slug}` },
  ]);

  return (
    <main id="icerik" className="py-14 md:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />

      <article className="editorial-container">
        <div className="mx-auto max-w-[70ch]">
          <nav aria-label="İçerik yolu" className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            <Link href="/yazilar" className="hover:underline underline-offset-4">
              Yazılar
            </Link>
            {post.category && (
              <>
                <span className="mx-2" aria-hidden="true">
                  /
                </span>
                <Link
                  href={`/yazilar?kategori=${encodeURIComponent(post.category.slug)}`}
                  className="hover:underline underline-offset-4"
                >
                  {post.category.title}
                </Link>
              </>
            )}
          </nav>

          <h1 className="mt-5 text-3xl font-medium leading-tight sm:text-4xl md:text-[2.75rem]">
            {post.title}
          </h1>

          <div
            className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-b pb-6 text-sm"
            style={{
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            <span>Klinik Psikolog Nisa Aygün</span>
            <time dateTime={post.publishedAt}>{formatTurkishDate(post.publishedAt)}</time>
            <span>{post.readingTimeMinutes} dk okuma</span>
          </div>

          {post.coverImageUrl && (
            <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-xl border" style={{ borderColor: 'var(--border-subtle)' }}>
              <Image
                src={post.coverImageUrl}
                alt={post.coverImageAlt || post.title}
                fill
                sizes="(max-width: 768px) 100vw, 760px"
                className="object-cover"
                priority
              />
            </div>
          )}

          <div className="mt-8">
            <PortableTextRenderer value={post.body} />
          </div>

          <aside
            className="mt-14 rounded-2xl border p-7 md:p-8"
            style={{
              backgroundColor: 'var(--surface-subtle)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <p className="text-lg font-medium" style={{ fontFamily: 'var(--font-display), Georgia, serif', color: 'var(--text-heading)' }}>
              Klinik Psikolog Nisa Aygün
            </p>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Yetişkin bireysel psikoterapi — Ankara yüz yüze ve Türkiye geneli online görüşmeler.
              İlk değerlendirme seansı planlamak için iletişime geçebilirsiniz.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <TactileLinkButton href="/iletisim" variant="primary">
                İletişime Geç
              </TactileLinkButton>
              <TactileLinkButton
                href={whatsapp.href}
                external={whatsapp.isExternal}
                variant="secondary"
              >
                WhatsApp&apos;tan Yazın
              </TactileLinkButton>
            </div>
          </aside>
        </div>
      </article>
    </main>
  );
}
