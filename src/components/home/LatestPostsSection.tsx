import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { BlogPostSummary } from '@/sanity/queries';
import { assetPath } from '@/lib/asset-path';
import { CalmReveal } from '@/components/motion/MotionPrimitives';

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

export function LatestPostsSection({ posts }: { posts: BlogPostSummary[] }) {
  const [featured, ...rest] = posts.slice(0, 4);

  if (!featured) return null;

  return (
    <section className="py-20 md:py-28">
      <div className="editorial-container">
        <CalmReveal className="flex flex-col justify-between gap-4 pb-10 sm:flex-row sm:items-end md:pb-12">
          <div>
            <h2 className="text-3xl font-light leading-tight sm:text-4xl lg:text-[2.85rem]">
              Blog
            </h2>
            <p className="mt-3 max-w-xl text-base" style={{ color: 'var(--text-secondary)' }}>
              Yetişkin psikoterapisi, BDT, kaygı ve ilişkiler üzerine güncel değerlendirmeler.
            </p>
          </div>
          <Link
            href="/yazilar"
            className="inline-flex min-h-[44px] items-center text-sm font-semibold underline underline-offset-4 hover:decoration-2"
            style={{ color: 'var(--accent-primary-hover)' }}
          >
            Tüm blog yazıları
          </Link>
        </CalmReveal>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Featured Magazine Lead Story */}
          <CalmReveal className="lg:col-span-7">
            <article className="group">
              <Link
                href={`/yazilar/${featured.slug}`}
                className="relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <Image
                  src={assetPath(featured.coverImageUrl || '/images/editorial-botanical-study.jpg')}
                  alt={featured.coverImageAlt || featured.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 56vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </Link>

              <div className="mt-6 flex flex-wrap items-center gap-4 text-xs">
                {featured.category && (
                  <span
                    className="font-semibold"
                    style={{ color: 'var(--accent-botanical-text)' }}
                  >
                    {featured.category.title}
                  </span>
                )}
                <time dateTime={featured.publishedAt} style={{ color: 'var(--text-secondary)' }}>
                  {formatTurkishDate(featured.publishedAt)}
                </time>
                <span style={{ color: 'var(--text-secondary)' }}>
                  {featured.readingTimeMinutes} dk okuma
                </span>
              </div>

              <h3 className="mt-3 text-2xl font-normal leading-snug sm:text-3xl">
                <Link
                  href={`/yazilar/${featured.slug}`}
                  className="transition-colors hover:underline underline-offset-4"
                  style={{ color: 'var(--text-heading)' }}
                >
                  {featured.title}
                </Link>
              </h3>

              <p
                className="prose-measure mt-3 text-base leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {featured.excerpt}
              </p>
            </article>
          </CalmReveal>

          {/* Editorial Literary Index Stack */}
          <CalmReveal
            delay={0.08}
            className="border-t lg:col-span-5"
          >
            <div className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
              {rest.map((post) => (
                <article
                  key={post.slug}
                  className="py-6 first:pt-5"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    {post.category && (
                      <span
                        className="font-semibold"
                        style={{ color: 'var(--accent-botanical-text)' }}
                      >
                        {post.category.title}
                      </span>
                    )}
                    <span style={{ color: 'var(--text-secondary)' }}>
                      {post.readingTimeMinutes} dk okuma
                    </span>
                  </div>

                  <h3 className="mt-2 text-xl font-normal leading-snug">
                    <Link
                      href={`/yazilar/${post.slug}`}
                      className="transition-colors hover:underline underline-offset-4"
                      style={{ color: 'var(--text-heading)' }}
                    >
                      {post.title}
                    </Link>
                  </h3>

                  <p
                    className="mt-2 line-clamp-2 text-sm leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {post.excerpt}
                  </p>

                  <time
                    dateTime={post.publishedAt}
                    className="mt-3 block text-xs"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {formatTurkishDate(post.publishedAt)}
                  </time>
                </article>
              ))}
            </div>
          </CalmReveal>
        </div>
      </div>
    </section>
  );
}
