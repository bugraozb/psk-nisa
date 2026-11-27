import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { BlogPostSummary } from '@/sanity/queries';
import {
  CalmReveal,
  StaggerGroup,
  StaggerItem,
  TactileCard,
} from '@/components/motion/MotionPrimitives';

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

const FALLBACK_COVERS = ['/images/3.jpeg', '/images/4.jpeg', '/images/6.jpeg'];

export function LatestPostsSection({ posts }: { posts: BlogPostSummary[] }) {
  const recent = posts.slice(0, 3);

  return (
    <section className="py-16 md:py-24">
      <div className="editorial-container">
        <CalmReveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-medium leading-tight md:text-4xl">
                Blog
              </h2>
              <p className="mt-3 max-w-xl text-base" style={{ color: 'var(--text-secondary)' }}>
                Yetişkin psikoterapisi, kaygı ve ilişkiler üzerine güncel değerlendirmeler.
              </p>
            </div>
            <Link
              href="/yazilar"
              className="inline-flex min-h-[44px] items-center text-sm font-semibold underline underline-offset-4 hover:decoration-2"
              style={{ color: 'var(--accent-primary-hover)' }}
            >
              Tüm blog yazıları
            </Link>
          </div>
        </CalmReveal>

        <StaggerGroup className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
          {recent.map((post, idx) => {
            const coverSrc = post.coverImageUrl || FALLBACK_COVERS[idx % FALLBACK_COVERS.length];
            const coverAlt = post.coverImageAlt || post.title;

            return (
              <StaggerItem key={post.slug}>
                <TactileCard
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border"
                  style={{
                    backgroundColor: 'var(--surface-card)',
                    borderColor: 'var(--border-subtle)',
                    boxShadow: 'var(--shadow-subtle)',
                  }}
                >
                  <Link
                    href={`/yazilar/${post.slug}`}
                    className="relative block aspect-[16/10] w-full overflow-hidden"
                  >
                    <Image
                      src={coverSrc}
                      alt={coverAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      {post.category && (
                        <span
                          className="rounded-full px-2.5 py-1 font-medium"
                          style={{
                            backgroundColor: 'var(--color-parchment)',
                            color: 'var(--color-oxblood)',
                          }}
                        >
                          {post.category.title}
                        </span>
                      )}
                      <span style={{ color: 'var(--text-secondary)' }}>
                        {post.readingTimeMinutes} dk okuma
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl font-medium leading-snug">
                      <Link
                        href={`/yazilar/${post.slug}`}
                        className="hover:underline underline-offset-4"
                        style={{ color: 'var(--text-heading)' }}
                      >
                        {post.title}
                      </Link>
                    </h3>

                    <p
                      className="mt-2.5 flex-1 text-sm leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {post.excerpt}
                    </p>

                    <div
                      className="mt-5 border-t pt-3.5 text-xs"
                      style={{
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      <time dateTime={post.publishedAt}>{formatTurkishDate(post.publishedAt)}</time>
                    </div>
                  </div>
                </TactileCard>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
