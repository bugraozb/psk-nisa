import React from 'react';
import Image from 'next/image';
import { HOME_CONTENT } from '@/content/home';
import { HeroOrganicFrame, SubtleBlobAccent } from '@/components/svg/OrganicShapes';
import { CalmReveal, TactileLinkButton } from '@/components/motion/MotionPrimitives';
import { buildWhatsAppHref } from '@/lib/whatsapp';
import type { SiteSettings } from '@/sanity/queries';

export function HeroSection({ settings }: { settings: SiteSettings }) {
  const whatsapp = buildWhatsAppHref(settings.whatsappNumber, settings.whatsappPrefill);

  return (
    <section className="relative overflow-hidden py-10 md:py-16 lg:py-20">
      <SubtleBlobAccent className="pointer-events-none absolute -left-24 -top-16 h-80 w-80 opacity-80" />

      <div className="editorial-container relative grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
        <CalmReveal y={14} className="min-w-0">
          <div className="mb-5 flex flex-wrap items-center gap-2.5 text-sm font-medium">
            <span
              className="inline-flex items-center rounded-full px-3.5 py-1"
              style={{
                backgroundColor: 'var(--color-parchment)',
                color: 'var(--color-oxblood)',
              }}
            >
              Çankaya, Ankara &amp; Online
            </span>
            <span
              className="inline-flex items-center rounded-full border px-3.5 py-1"
              style={{
                borderColor: 'var(--color-olive)',
                color: 'var(--accent-olive-text)',
                backgroundColor: 'var(--surface-card)',
              }}
            >
              BDT Yönelimli Yetişkin Psikoterapi
            </span>
          </div>

          <h1 className="text-4xl font-medium leading-[1.1] sm:text-5xl lg:text-[3.6rem]">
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
              variant="ochre"
            >
              {HOME_CONTENT.hero.secondaryCta}
            </TactileLinkButton>
          </div>
        </CalmReveal>

        <CalmReveal delay={0.1} y={18} className="relative mx-auto w-full max-w-md lg:max-w-none">
          <HeroOrganicFrame className="pointer-events-none absolute -inset-5 h-[calc(100%+2.5rem)] w-[calc(100%+2.5rem)]" />
          <div
            className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border-2"
            style={{
              borderColor: 'var(--surface-card)',
              boxShadow: 'var(--shadow-elevated)',
              backgroundColor: 'var(--surface-subtle)',
            }}
          >
            <Image
              src="/images/portre.jpeg"
              alt="Klinik Psikolog Nisa Aygün portre fotoğrafı"
              fill
              priority
              sizes="(max-width: 1024px) 92vw, 44vw"
              className="object-cover object-top"
            />
          </div>
        </CalmReveal>
      </div>
    </section>
  );
}
