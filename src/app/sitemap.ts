import type { MetadataRoute } from 'next';
import { getPosts } from '@/sanity/queries';

const BASE_URL = 'https://nisaaygun.com';

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${BASE_URL}/hakkimda`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/calisma-alanlari`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/yazilar`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${BASE_URL}/iletisim`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/gizlilik-ve-kvkk`, changeFrequency: 'yearly', priority: 0.3 },
  ];

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE_URL}/yazilar/${post.slug}`,
    lastModified: post.publishedAt,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  return [...staticRoutes, ...postRoutes];
}
