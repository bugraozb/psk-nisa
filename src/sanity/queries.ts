import { getSanityClient } from './client';
import {
  FALLBACK_CATEGORIES,
  FALLBACK_POSTS,
  type BlogCategory,
  type BlogPostDetail,
  type BlogPostSummary,
} from '@/content/fallback-posts';
import { estimateReadingTimeMinutes, type PortableTextBlock } from '@/lib/reading-time';

export interface SiteSettings {
  whatsappNumber?: string | null;
  whatsappPrefill?: string | null;
  contactEmail: string;
  officeDistrict?: string | null;
  workingHours?: string | null;
  instagramUrl?: string | null;
  linkedinUrl?: string | null;
  cityLabel: string;
}

const DEFAULT_SETTINGS: SiteSettings = {
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+90 543 951 42 13',
  whatsappPrefill:
    'Merhaba, Ankara Çankaya yüz yüze veya online yetişkin bireysel psikoterapi ilk değerlendirme seansı hakkında bilgi almak istiyorum.',
  contactEmail: process.env.CONTACT_TO_EMAIL || 'iletisim@nisaaygun.com',
  officeDistrict: 'Çankaya',
  workingHours: 'Hafta içi ve randevu ile',
  instagramUrl:
    process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://www.instagram.com/kln.psk.nisanuraygun/',
  linkedinUrl:
    process.env.NEXT_PUBLIC_LINKEDIN_URL || 'https://www.linkedin.com/in/nisaaygun/',
  cityLabel: 'Çankaya, Ankara (Yüz Yüze) & Online',
};

interface RawSanityPost {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  category?: BlogCategory | null;
  coverImageUrl?: string | null;
  coverImageAlt?: string | null;
  body?: PortableTextBlock[];
  seoTitle?: string | null;
  seoDescription?: string | null;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const client = getSanityClient();
  if (!client) {
    return DEFAULT_SETTINGS;
  }

  try {
    const data = await client.fetch<Partial<SiteSettings> | null>(
      `*[_type == "siteSettings"][0]{
        whatsappNumber,
        whatsappPrefill,
        contactEmail,
        officeDistrict,
        workingHours,
        instagramUrl,
        linkedinUrl
      }`,
      {},
      { next: { revalidate: 60 } }
    );

    if (!data) return DEFAULT_SETTINGS;

    return {
      ...DEFAULT_SETTINGS,
      ...data,
      contactEmail: data.contactEmail || DEFAULT_SETTINGS.contactEmail,
      cityLabel: data.officeDistrict
        ? `${data.officeDistrict}, Ankara (Yüz Yüze) & Online`
        : DEFAULT_SETTINGS.cityLabel,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function getCategories(): Promise<BlogCategory[]> {
  const client = getSanityClient();
  if (!client) {
    return FALLBACK_CATEGORIES;
  }

  try {
    const categories = await client.fetch<BlogCategory[]>(
      `*[_type == "category"] | order(title asc){
        title,
        "slug": slug.current,
        description
      }`,
      {},
      { next: { revalidate: 60 } }
    );
    return categories.length > 0 ? categories : FALLBACK_CATEGORIES;
  } catch {
    return FALLBACK_CATEGORIES;
  }
}

export async function getPosts(categorySlug?: string): Promise<BlogPostSummary[]> {
  const client = getSanityClient();

  if (!client) {
    const list = categorySlug
      ? FALLBACK_POSTS.filter((post) => post.category?.slug === categorySlug)
      : FALLBACK_POSTS;
    return list;
  }

  try {
    const query = categorySlug
      ? `*[_type == "post" && category->slug.current == $categorySlug] | order(publishedAt desc){
          "slug": slug.current,
          title,
          excerpt,
          publishedAt,
          "category": category->{title, "slug": slug.current, description},
          "coverImageUrl": coverImage.asset->url,
          "coverImageAlt": coverImage.alt,
          body
        }`
      : `*[_type == "post"] | order(publishedAt desc){
          "slug": slug.current,
          title,
          excerpt,
          publishedAt,
          "category": category->{title, "slug": slug.current, description},
          "coverImageUrl": coverImage.asset->url,
          "coverImageAlt": coverImage.alt,
          body
        }`;

    const rows = await client.fetch<RawSanityPost[]>(
      query,
      categorySlug ? { categorySlug } : {},
      { next: { revalidate: 60 } }
    );

    if (rows.length === 0 && !categorySlug) {
      return FALLBACK_POSTS;
    }

    return rows.map((row) => ({
      slug: row.slug,
      title: row.title,
      excerpt: row.excerpt,
      publishedAt: row.publishedAt,
      category: row.category ?? null,
      coverImageUrl: row.coverImageUrl ?? null,
      coverImageAlt: row.coverImageAlt ?? null,
      readingTimeMinutes: estimateReadingTimeMinutes(row.body),
    }));
  } catch {
    return categorySlug
      ? FALLBACK_POSTS.filter((post) => post.category?.slug === categorySlug)
      : FALLBACK_POSTS;
  }
}

export async function getPostBySlug(slug: string): Promise<BlogPostDetail | null> {
  const client = getSanityClient();

  if (!client) {
    return FALLBACK_POSTS.find((post) => post.slug === slug) ?? null;
  }

  try {
    const row = await client.fetch<RawSanityPost | null>(
      `*[_type == "post" && slug.current == $slug][0]{
        "slug": slug.current,
        title,
        excerpt,
        publishedAt,
        "category": category->{title, "slug": slug.current, description},
        "coverImageUrl": coverImage.asset->url,
        "coverImageAlt": coverImage.alt,
        body,
        seoTitle,
        seoDescription
      }`,
      { slug },
      { next: { revalidate: 60 } }
    );

    if (!row) {
      return FALLBACK_POSTS.find((post) => post.slug === slug) ?? null;
    }

    return {
      slug: row.slug,
      title: row.title,
      excerpt: row.excerpt,
      publishedAt: row.publishedAt,
      category: row.category ?? null,
      coverImageUrl: row.coverImageUrl ?? null,
      coverImageAlt: row.coverImageAlt ?? null,
      body: row.body ?? [],
      seoTitle: row.seoTitle ?? null,
      seoDescription: row.seoDescription ?? null,
      readingTimeMinutes: estimateReadingTimeMinutes(row.body),
    };
  } catch {
    return FALLBACK_POSTS.find((post) => post.slug === slug) ?? null;
  }
}

export type { BlogCategory, BlogPostSummary, BlogPostDetail };
