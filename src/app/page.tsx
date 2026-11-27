import React from 'react';
import { getPosts, getSiteSettings } from '@/sanity/queries';
import { buildFaqJsonLd, buildPracticeJsonLd, serializeJsonLd } from '@/lib/seo';
import { FAQ_ITEMS } from '@/content/faq';
import { HeroSection } from '@/components/home/HeroSection';
import { ApproachSection } from '@/components/home/ApproachSection';
import { WorkingAreasSection } from '@/components/home/WorkingAreasSection';
import { FirstSessionSection } from '@/components/home/FirstSessionSection';
import { LatestPostsSection } from '@/components/home/LatestPostsSection';
import { FaqSection } from '@/components/home/FaqSection';
import { ClosingContactBand } from '@/components/home/ClosingContactBand';

export const revalidate = 60;

export default async function HomePage() {
  const [settings, posts] = await Promise.all([getSiteSettings(), getPosts()]);
  const jsonLd = buildPracticeJsonLd(settings);
  const faqJsonLd = buildFaqJsonLd(FAQ_ITEMS);

  return (
    <main id="icerik">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
      />
      <HeroSection settings={settings} />
      <ApproachSection />
      <WorkingAreasSection />
      <FirstSessionSection />
      <LatestPostsSection posts={posts} />
      <FaqSection />
      <ClosingContactBand settings={settings} />
    </main>
  );
}
