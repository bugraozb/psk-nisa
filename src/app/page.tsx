import React from 'react';
import { getPosts, getSiteSettings } from '@/sanity/queries';
import { buildPracticeJsonLd, serializeJsonLd } from '@/lib/seo';
import { HeroSection } from '@/components/home/HeroSection';
import { ApproachSection } from '@/components/home/ApproachSection';
import { WorkingAreasSection } from '@/components/home/WorkingAreasSection';
import { FirstSessionSection } from '@/components/home/FirstSessionSection';
import { LatestPostsSection } from '@/components/home/LatestPostsSection';
import { ClosingContactBand } from '@/components/home/ClosingContactBand';

export const revalidate = 60;

export default async function HomePage() {
  const [settings, posts] = await Promise.all([getSiteSettings(), getPosts()]);
  const jsonLd = buildPracticeJsonLd(settings);

  return (
    <main id="icerik">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <HeroSection settings={settings} />
      <ApproachSection />
      <WorkingAreasSection />
      <FirstSessionSection />
      <LatestPostsSection posts={posts} />
      <ClosingContactBand settings={settings} />
    </main>
  );
}
