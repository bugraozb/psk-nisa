import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getCategories, getPosts } from '@/sanity/queries';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Psikoloji ve Psikoterapi Blog Yazıları',
  description:
    'Yetişkin psikoterapisi, Bilişsel Davranışçı Terapi (BDT), kaygı, ilişkiler ve duygu düzenleme üzerine klinik psikoloji blog yazıları.',
  alternates: { canonical: '/yazilar' },
  openGraph: {
    title: 'Psikoloji ve Psikoterapi Blog Yazıları',
    description: 'BDT, kaygı, ilişkiler ve yetişkin psikoterapisi üzerine güncel blog yazıları.',
    url: 'https://nisaaygun.com/yazilar',
  },
};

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

export default async function BlogListPage({
  searchParams,
}: {
  searchParams: Promise<{ kategori?: string; q?: string }>;
}) {
  const { kategori, q } = await searchParams;
  const activeCategory = kategori?.trim() || undefined;
  const searchQuery = q?.trim() || '';

  const [categories, rawPosts] = await Promise.all([
    getCategories(),
    getPosts(activeCategory),
  ]);

  const normalizedQuery = searchQuery.toLocaleLowerCase('tr-TR');
  const posts = normalizedQuery
    ? rawPosts.filter((post) => {
        const haystack = `${post.title} ${post.excerpt} ${post.category?.title ?? ''}`.toLocaleLowerCase('tr-TR');
        return haystack.includes(normalizedQuery);
      })
    : rawPosts;

  return (
    <main id="icerik" className="py-14 md:py-20">
      <div className="editorial-container">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-medium leading-tight md:text-5xl">Blog</h1>
            <p className="mt-4 text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Psikoterapi süreci, BDT, kaygı, duygu düzenleme ve yetişkin ilişkileri üzerine notlar.
            </p>
          </div>

          <form
            action="/yazilar"
            method="GET"
            role="search"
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
              defaultValue={searchQuery}
              placeholder="Yazılarda ara (örn. kaygı, sınır)..."
              className="min-h-[44px] w-full rounded-lg border px-4 py-2 text-sm"
              style={{
                backgroundColor: 'var(--input-bg)',
                borderColor: 'var(--input-border)',
                color: 'var(--input-text)',
              }}
            />
            <button
              type="submit"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold"
              style={{
                backgroundColor: 'var(--button-primary-bg)',
                color: 'var(--button-primary-text)',
              }}
            >
              Ara
            </button>
          </form>
        </div>

        <nav aria-label="Yazı kategorileri" className="mt-8 flex flex-wrap items-center gap-2.5">
          <Link
            href={searchQuery ? `/yazilar?q=${encodeURIComponent(searchQuery)}` : '/yazilar'}
            aria-current={!activeCategory ? 'page' : undefined}
            className="inline-flex min-h-[40px] items-center rounded-md border px-4 py-2 text-sm font-medium transition-opacity hover:opacity-85"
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
                className="inline-flex min-h-[40px] items-center rounded-md border px-4 py-2 text-sm font-medium transition-opacity hover:opacity-85"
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
              href={activeCategory ? `/yazilar?kategori=${encodeURIComponent(activeCategory)}` : '/yazilar'}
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
            <h2 className="text-2xl font-medium">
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
                className="inline-flex min-h-[44px] items-center justify-center rounded-md px-5 py-2.5 text-sm font-medium"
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
          <div className="mt-12 divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
            {posts.map((post) => (
              <article
                key={post.slug}
                className="grid grid-cols-1 gap-5 py-8 md:grid-cols-12 md:items-start"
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
                  <h2 className="mt-1 text-2xl font-medium leading-snug md:text-3xl">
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
