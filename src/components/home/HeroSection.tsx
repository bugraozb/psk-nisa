import React from 'react';
import { HOME_CONTENT } from '@/content/home';
import { HeroOrganicFrame } from '@/components/svg/OrganicShapes';
import { TactileLinkButton } from '@/components/motion/MotionPrimitives';
import { buildWhatsAppHref } from '@/lib/whatsapp';
import type { SiteSettings } from '@/sanity/queries';

export function HeroSection({ settings }: { settings: SiteSettings }) {
  const whatsapp = buildWhatsAppHref(settings.whatsappNumber, settings.whatsappPrefill);

  return (
    <section className="py-12 md:py-16 lg:py-20">
      <div className="editorial-container grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
        <div className="min-w-0">
          <h1 className="text-4xl font-medium leading-[1.12] sm:text-5xl lg:text-[3.5rem]">
            {HOME_CONTENT.hero.headline}
          </h1>

          <p
            className="mt-6 max-w-xl text-lg leading-relaxed md:text-xl"
            style={{ color: 'var(--text-secondary)' }}
          >
            {HOME_CONTENT.hero.sentence}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <TactileLinkButton href="/iletisim" variant="primary">
              {HOME_CONTENT.hero.primaryCta}
            </TactileLinkButton>
            <TactileLinkButton
              href={whatsapp.href}
              external={whatsapp.isExternal}
              variant="secondary"
            >
              {HOME_CONTENT.hero.secondaryCta}
            </TactileLinkButton>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <HeroOrganicFrame className="pointer-events-none absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)]" />
          <div
            className="relative flex aspect-[4/5] w-full flex-col items-center justify-center rounded-2xl border p-8 text-center"
            style={{
              backgroundColor: 'var(--surface-subtle)',
              borderColor: 'var(--border-subtle)',
              boxShadow: 'var(--shadow-subtle)',
            }}
          >
            <div
              className="flex h-16 w-16 items-center justify-center rounded-full border text-xl"
              style={{
                borderColor: 'var(--border-strong)',
                color: 'var(--text-heading)',
                fontFamily: 'var(--font-display), Georgia, serif',
              }}
              aria-hidden="true"
            >
              NA
            </div>
            <p className="mt-5 text-sm font-semibold" style={{ color: 'var(--text-heading)' }}>
              {HOME_CONTENT.hero.portraitPlaceholderTitle}
            </p>
            <p className="mt-2 max-w-xs text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {HOME_CONTENT.hero.portraitPlaceholderNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
