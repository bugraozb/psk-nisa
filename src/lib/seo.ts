import type { BlogPostDetail, SiteSettings } from '@/sanity/queries';

export interface PracticeJsonLd {
  '@context': 'https://schema.org';
  '@type': ['LocalBusiness', 'Person'];
  name: string;
  url: string;
  description: string;
  email: string;
  telephone?: string;
  areaServed: Array<{ '@type': string; name: string }>;
  address: {
    '@type': 'PostalAddress';
    addressLocality: string;
    addressCountry: string;
    streetAddress?: string;
  };
}

export function buildPracticeJsonLd(settings: SiteSettings): PracticeJsonLd {
  const cleanPhone = settings.whatsappNumber?.replace(/\D/g, '');
  const hasRealPhone = Boolean(cleanPhone && cleanPhone.length >= 10);

  const schema: PracticeJsonLd = {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'Person'],
    name: 'Klinik Psikolog Nisa Aygün',
    url: 'https://nisaaygun.com',
    description:
      'Ankara yüz yüze ve Türkiye geneli online yetişkin bireysel psikoterapi hizmeti.',
    email: settings.contactEmail,
    areaServed: [
      { '@type': 'City', name: 'Ankara' },
      { '@type': 'Country', name: 'Türkiye' },
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Ankara',
      addressCountry: 'TR',
    },
  };

  if (settings.officeDistrict?.trim()) {
    schema.address.streetAddress = settings.officeDistrict.trim();
  }

  if (hasRealPhone && settings.whatsappNumber) {
    schema.telephone = settings.whatsappNumber;
  }

  return schema;
}

export function buildBlogPostingJsonLd(post: BlogPostDetail) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    datePublished: post.publishedAt,
    inLanguage: 'tr-TR',
    url: `https://nisaaygun.com/yazilar/${post.slug}`,
    author: {
      '@type': 'Person',
      name: 'Klinik Psikolog Nisa Aygün',
      url: 'https://nisaaygun.com/hakkimda',
    },
    publisher: {
      '@type': 'Person',
      name: 'Klinik Psikolog Nisa Aygün',
      url: 'https://nisaaygun.com',
    },
    ...(post.coverImageUrl ? { image: post.coverImageUrl } : {}),
  };
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
