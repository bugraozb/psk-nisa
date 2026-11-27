import React from 'react';
import Link from 'next/link';
import type { BlogPostSummary } from '@/sanity/queries';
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
  const recent = posts.slice(0, 3);

  return (
    <section className="py-16 md:py-24">
      <div className="editorial-container">
        <CalmReveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-medium leading-tight md:text-4xl">
                Yazılar ve notlar
              </h2>
              <p className="mt-3 max-w-xl text-base" style={{ color: 'var(--text-secondary)' }}>
                Yetişkin psikoterapisi, kaygı ve ilişkiler üzerine güncel değerlendirmeler.
              </p>
            </div>
            <Link
              href="/yazilar"
              className="inline-flex min-h-[44px] items-center text-sm font-semibold underline underline-offset-4 transition-opacity hover:opacity-75"
              style={{ color: 'var(--accent-primary)' }}
            >
              Tüm yazıları gör
            </Link>
          </div>

          <div className="mt-10 divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
            {recent.map((post) => (
              <article
                key={post.slug}
                className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:items-baseline"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="text-sm md:col-span-3" style={{ color: 'var(--text-secondary)' }}>
                  <time dateTime={post.publishedAt}>{formatTurkishDate(post.publishedAt)}</time>
                  <p className="mt-1 text-xs">{post.readingTimeMinutes} dk okuma</p>
                </div>

                <div className="md:col-span-9">
                  {post.category && (
                    <p
                      className="text-xs font-medium"
                      style={{ color: 'var(--accent-olive-text)' }}
                    >
                      {post.category.title}
                    </p>
                  )}
                  <h3 className="mt-1 text-2xl font-medium leading-snug">
                    <Link
                      href={`/yazilar/${post.slug}`}
                      className="transition-colors hover:underline underline-offset-4"
                      style={{ color: 'var(--text-heading)' }}
                    >
                      {post.title}
                    </Link>
                  </h3>
                  <p
                    className="prose-measure mt-2 text-sm leading-relaxed md:text-base"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {post.excerpt}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </CalmReveal>
      </div>
    </section>
  );
}
