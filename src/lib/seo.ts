import type { BlogPostDetail, SiteSettings } from '@/sanity/queries';
import type { FaqItem } from '@/content/faq';

export interface PracticeJsonLd {
  '@context': 'https://schema.org';
  '@type': ['LocalBusiness', 'Person'];
  name: string;
  alternateName: string;
  url: string;
  description: string;
  email: string;
  telephone?: string;
  sameAs?: string[];
  knowsAbout: string[];
  areaServed: Array<{ '@type': string; name: string }>;
  address: {
    '@type': 'PostalAddress';
    addressLocality: string;
    addressRegion: string;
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
    name: 'Klinik Psikolog Nisanur Aygün',
    alternateName: 'Ankara Çankaya Klinik Psikolog — Nisa Aygün',
    url: 'https://nisaaygun.com',
    description:
      'Ankara Çankaya yüz yüze ve Türkiye geneli online Bilişsel Davranışçı Terapi (BDT) yönelimli yetişkin bireysel psikoterapi.',
    email: settings.contactEmail,
    knowsAbout: [
      'Bilişsel Davranışçı Terapi (BDT)',
      'Yetişkin Bireysel Psikoterapi',
      'Online Psikoterapi',
      'Kaygı ve Panik Bozuklukları',
      'Depresyon ve Duygudurum',
      'İlişki ve Sınır Problemleri',
    ],
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Çankaya, Ankara' },
      { '@type': 'City', name: 'Ankara' },
      { '@type': 'Country', name: 'Türkiye' },
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Ankara',
      addressRegion: 'Ankara',
      addressCountry: 'TR',
    },
  };

  if (settings.officeDistrict?.trim()) {
    schema.address.streetAddress = settings.officeDistrict.trim();
  }

  if (hasRealPhone && settings.whatsappNumber) {
    schema.telephone = settings.whatsappNumber;
  }

  const sameAs = [settings.instagramUrl, settings.linkedinUrl].filter(
    (url): url is string => Boolean(url && /^https?:\/\//i.test(url.trim()))
  );
  if (sameAs.length > 0) {
    schema.sameAs = sameAs;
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

export function buildFaqJsonLd(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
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
