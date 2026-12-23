import React from 'react';
import type { Metadata } from 'next';
import { getCategories, getPosts } from '@/sanity/queries';
import { BlogListClient } from '@/components/blog/BlogListClient';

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

export default async function BlogListPage({
  searchParams,
}: {
  searchParams?: Promise<{ kategori?: string; q?: string }>;
}) {
  const resolved = searchParams ? await searchParams : {};
  const activeCategory = resolved.kategori?.trim() || undefined;
  const searchQuery = resolved.q?.trim() || '';

  const [categories, allPosts] = await Promise.all([getCategories(), getPosts()]);

  return (
    <BlogListClient
      allPosts={allPosts}
      categories={categories}
      initialCategory={activeCategory}
      initialQuery={searchQuery}
    />
  );
}
