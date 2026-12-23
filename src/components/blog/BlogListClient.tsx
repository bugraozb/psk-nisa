'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import type { BlogCategory, BlogPostSummary } from '@/sanity/queries';
import { PageBanner } from '@/components/layout/PageBanner';

interface BlogListClientProps {
  allPosts: BlogPostSummary[];
  categories: BlogCategory[];
  initialCategory?: string;
  initialQuery?: string;
  isStaticPreview?: boolean;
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

export function BlogListClient({
  allPosts,
  categories,
  initialCategory,
  initialQuery = '',
  isStaticPreview = false,
}: BlogListClientProps) {
  const [activeCategory, setActiveCategory] = useState<string | undefined>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);

  const posts = useMemo(() => {
    const byCategory = activeCategory
      ? allPosts.filter((post) => post.category?.slug === activeCategory)
      : allPosts;

    const normalized = searchQuery.trim().toLocaleLowerCase('tr-TR');
    if (!normalized) return byCategory;

    return byCategory.filter((post) => {
      const haystack = `${post.title} ${post.excerpt} ${post.category?.title ?? ''}`.toLocaleLowerCase(
        'tr-TR'
      );
      return haystack.includes(normalized);
    });
  }, [allPosts, activeCategory, searchQuery]);

  function handleSearchSubmit(e: React.FormEvent<HTMLFormElement>) {
    if (isStaticPreview) {
      e.preventDefault();
    }
  }

  return (
    <main id="icerik">
      <PageBanner
        italicNote="Okuma ve Farkındalık Notları"
        title="Blog"
        description="Psikoterapi süreci, Bilişsel Davranışçı Terapi (BDT), kaygı, duygu düzenleme ve yetişkin ilişkileri üzerine yazılar."
      >
        <form
          action="/yazilar"
          method="GET"
          role="search"
          onSubmit={handleSearchSubmit}
          className="flex w-full max-w-md items-center gap-2"
        >
          {activeCategory && <input type="hidden" name="kategori" value={activeCategory} />}
          <label htmlFor="blog-search-input" className="sr-only">
            Blog yazılarında ara
          </label>
          <input
            id="blog-search-input"
            name="q"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Yazılarda ara (örn. kaygı, sınır)..."
            className="min-h-[46px] w-full rounded-md border px-4 py-2 text-sm"
            style={{
              backgroundColor: 'var(--surface-page)',
              borderColor: 'var(--border-on-dark-strong)',
              color: 'var(--text-primary)',
            }}
          />
          <button
            type="submit"
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center rounded-md px-5 py-2 text-sm font-semibold"
            style={{
              backgroundColor: 'var(--color-gold)',
              color: 'var(--color-forest)',
            }}
          >
            Ara
          </button>
        </form>
      </PageBanner>

      <div className="editorial-container py-14 md:py-20">
        <nav aria-label="Yazı kategorileri" className="flex flex-wrap items-center gap-2.5">
          <Link
            href={searchQuery ? `/yazilar?q=${encodeURIComponent(searchQuery)}` : '/yazilar'}
            aria-current={!activeCategory ? 'page' : undefined}
            onClick={(e) => {
              if (isStaticPreview) {
                e.preventDefault();
                setActiveCategory(undefined);
              }
            }}
            className="inline-flex min-h-[40px] items-center rounded-md border px-4 py-2 text-sm font-medium transition-colors"
            style={{
              backgroundColor: !activeCategory ? 'var(--surface-inverse)' : 'transparent',
              color: !activeCategory ? 'var(--text-on-dark)' : 'var(--text-primary)',
              borderColor: !activeCategory ? 'var(--surface-inverse)' : 'var(--border-strong)',
            }}
          >
            Tüm yazılar
          </Link>
          {categories.map((cat) => {
            const isSelected = activeCategory === cat.slug;
            const querySuffix = searchQuery ? `&q=${encodeURIComponent(searchQuery)}` : '';
            return (
              <Link
                key={cat.slug}
                href={`/yazilar?kategori=${encodeURIComponent(cat.slug)}${querySuffix}`}
                aria-current={isSelected ? 'page' : undefined}
                onClick={(e) => {
                  if (isStaticPreview) {
                    e.preventDefault();
                    setActiveCategory(cat.slug);
                  }
                }}
                className="inline-flex min-h-[40px] items-center rounded-md border px-4 py-2 text-sm font-medium transition-colors"
                style={{
                  backgroundColor: isSelected ? 'var(--surface-inverse)' : 'transparent',
                  color: isSelected ? 'var(--text-on-dark)' : 'var(--text-primary)',
                  borderColor: isSelected ? 'var(--surface-inverse)' : 'var(--border-strong)',
                }}
              >
                {cat.title}
              </Link>
            );
          })}
          {searchQuery && (
            <Link
              href={
                activeCategory ? `/yazilar?kategori=${encodeURIComponent(activeCategory)}` : '/yazilar'
              }
              onClick={(e) => {
                if (isStaticPreview) {
                  e.preventDefault();
                  setSearchQuery('');
                }
              }}
              className="ml-1 text-sm font-semibold underline underline-offset-4"
              style={{ color: 'var(--accent-primary-hover)' }}
            >
              Aramayı temizle
            </Link>
          )}
        </nav>

        {posts.length === 0 ? (
          <div
            className="mt-12 rounded-xl border p-8 md:p-10"
            style={{
              backgroundColor: 'var(--surface-card)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <h2 className="text-2xl font-normal">
              {searchQuery
                ? `“${searchQuery}” için eşleşen yazı bulunamadı.`
                : 'Bu kategoride henüz yazı bulunmuyor.'}
            </h2>
            <p className="mt-3 text-base" style={{ color: 'var(--text-secondary)' }}>
              Diğer başlıklardaki yazıları incelemek için tüm yazılar listesine dönebilirsiniz.
            </p>
            <div className="mt-6">
              <Link
                href="/yazilar"
                onClick={(e) => {
                  if (isStaticPreview) {
                    e.preventDefault();
                    setActiveCategory(undefined);
                    setSearchQuery('');
                  }
                }}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md px-5 py-2.5 text-sm font-semibold"
                style={{
                  backgroundColor: 'var(--button-primary-bg)',
                  color: 'var(--button-primary-text)',
                }}
              >
                Tüm yazılar
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-12 divide-y border-t" style={{ borderColor: 'var(--border-strong)' }}>
            {posts.map((post) => (
              <article
                key={post.slug}
                className="grid grid-cols-1 gap-5 py-9 md:grid-cols-12 md:items-start"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="text-sm md:col-span-3" style={{ color: 'var(--text-secondary)' }}>
                  <time dateTime={post.publishedAt}>{formatTurkishDate(post.publishedAt)}</time>
                  <p className="mt-1 text-xs">{post.readingTimeMinutes} dk okuma</p>
                </div>

                <div className="md:col-span-9">
                  {post.category && (
                    <p
                      className="text-xs font-semibold"
                      style={{ color: 'var(--accent-botanical-text)' }}
                    >
                      {post.category.title}
                    </p>
                  )}
                  <h2 className="mt-1.5 text-2xl font-normal leading-snug md:text-3xl">
                    <Link
                      href={`/yazilar/${post.slug}`}
                      className="hover:underline underline-offset-4"
                      style={{ color: 'var(--text-heading)' }}
                    >
                      {post.title}
                    </Link>
                  </h2>
                  <p
                    className="prose-measure mt-3 text-base leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {post.excerpt}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
