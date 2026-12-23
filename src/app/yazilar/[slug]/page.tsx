import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getPostBySlug, getPosts, getSiteSettings } from '@/sanity/queries';
import { PortableTextRenderer } from '@/components/blog/PortableTextRenderer';
import { SharePostButton } from '@/components/blog/SharePostButton';
import { extractHeadingsFromPortableText } from '@/lib/toc';
import { buildBlogPostingJsonLd, buildBreadcrumbJsonLd, serializeJsonLd } from '@/lib/seo';
import { buildWhatsAppHref } from '@/lib/whatsapp';
import { TactileLinkButton } from '@/components/motion/MotionPrimitives';

export const revalidate = 60;

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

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
  const [post, settings, allPosts] = await Promise.all([
    getPostBySlug(slug),
    getSiteSettings(),
    getPosts(),
  ]);

  if (!post) {
    notFound();
  }

  const whatsapp = buildWhatsAppHref(settings.whatsappNumber, settings.whatsappPrefill);
  const articleUrl = `https://nisaaygun.com/yazilar/${post.slug}`;
  const headings = extractHeadingsFromPortableText(post.body);

  const otherPosts = allPosts.filter((p) => p.slug !== post.slug);
  const sameCategory = otherPosts.filter(
    (p) => post.category && p.category?.slug === post.category.slug
  );
  const relatedPosts = [...sameCategory, ...otherPosts.filter((p) => !sameCategory.includes(p))].slice(
    0,
    2
  );

  const articleJsonLd = buildBlogPostingJsonLd(post);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Ana Sayfa', url: 'https://nisaaygun.com' },
    { name: 'Blog', url: 'https://nisaaygun.com/yazilar' },
    { name: post.title, url: articleUrl },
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
              Blog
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
            className="mt-5 flex flex-wrap items-center justify-between gap-4 border-b pb-6 text-sm"
            style={{
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
              <span>Klinik Psikolog Nisanur Aygün</span>
              <time dateTime={post.publishedAt}>{formatTurkishDate(post.publishedAt)}</time>
              <span>{post.readingTimeMinutes} dk okuma</span>
            </div>
            <SharePostButton title={post.title} url={articleUrl} />
          </div>

          {headings.length >= 2 && (
            <nav
              aria-label="İçindekiler"
              className="mt-7 rounded-xl border p-5"
              style={{
                backgroundColor: 'var(--surface-subtle)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <p className="text-sm font-semibold" style={{ color: 'var(--text-heading)' }}>
                İçindekiler
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                {headings.map((h) => (
                  <li key={h.id} className={h.level === 3 ? 'pl-4' : ''}>
                    <a
                      href={`#${h.id}`}
                      className="underline-offset-4 hover:underline"
                      style={{ color: 'var(--accent-primary-hover)' }}
                    >
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {post.coverImageUrl && (
            <div
              className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-xl border"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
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
            <p
              className="text-lg font-medium"
              style={{ fontFamily: 'var(--font-display), Georgia, serif', color: 'var(--text-heading)' }}
            >
              Klinik Psikolog Nisanur Aygün
            </p>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              BDT yönelimli yetişkin bireysel psikoterapi — Çankaya, Ankara yüz yüze ve Türkiye
              geneli online görüşmeler. İlk değerlendirme seansı planlamak için iletişime
              geçebilirsiniz.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <TactileLinkButton href="/iletisim" variant="primary">
                İletişime Geç
              </TactileLinkButton>
              <TactileLinkButton
                href={whatsapp.href}
                external={whatsapp.isExternal}
                variant="gold"
              >
                WhatsApp&apos;tan Yazın
              </TactileLinkButton>
            </div>
          </aside>

          {relatedPosts.length > 0 && (
            <section className="mt-14 border-t pt-10" style={{ borderColor: 'var(--border-subtle)' }}>
              <h2 className="text-2xl font-medium">Benzer yazılar</h2>
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/yazilar/${related.slug}`}
                    className="block rounded-xl border p-5 transition-transform duration-150 hover:-translate-y-0.5"
                    style={{
                      backgroundColor: 'var(--surface-card)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    {related.category && (
                      <p className="text-xs font-medium" style={{ color: 'var(--accent-botanical-text)' }}>
                        {related.category.title}
                      </p>
                    )}
                    <p
                      className="mt-1.5 text-lg font-medium leading-snug"
                      style={{ color: 'var(--text-heading)' }}
                    >
                      {related.title}
                    </p>
                    <p className="mt-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                      {related.readingTimeMinutes} dk okuma
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </main>
  );
}
