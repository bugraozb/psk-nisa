import React from 'react';
import Image from 'next/image';
import { HOME_CONTENT } from '@/content/home';
import { WaveDivider } from '@/components/svg/OrganicShapes';
import { LiquidAuraCanvas } from '@/components/webgl/LiquidAuraCanvas';
import { CalmReveal, TactileLinkButton } from '@/components/motion/MotionPrimitives';
import { buildWhatsAppHref } from '@/lib/whatsapp';
import { assetPath } from '@/lib/asset-path';
import type { SiteSettings } from '@/sanity/queries';

export function ClosingContactBand({ settings }: { settings: SiteSettings }) {
  const whatsapp = buildWhatsAppHref(settings.whatsappNumber, settings.whatsappPrefill);

  return (
    <div>
      <WaveDivider
        topColor="var(--surface-subtle)"
        bottomColor="var(--surface-inverse-deep)"
        accentLayer="var(--color-gold)"
        warmLayer="var(--color-eucalyptus)"
      />
      <section
        className="dark-surface paper-grain relative overflow-hidden py-20 md:py-24"
        style={{
          backgroundColor: 'var(--surface-inverse-deep)',
          color: 'var(--text-on-dark)',
        }}
      >
        <LiquidAuraCanvas variant="closing" />

        <div className="editorial-container relative z-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <CalmReveal className="lg:col-span-7">
              <p
                className="text-base italic md:text-lg"
                style={{
                  fontFamily: 'var(--font-display), Georgia, serif',
                  color: 'var(--color-gold)',
                }}
              >
                Çankaya, Ankara &amp; Online
              </p>
              <h2
                className="mt-2.5 text-3xl font-light leading-[1.08] sm:text-4xl lg:text-[3.25rem]"
                style={{ color: 'var(--text-on-dark)' }}
              >
                {HOME_CONTENT.closing.heading}
              </h2>
              <p
                className="prose-measure mt-5 text-base leading-relaxed md:text-lg"
                style={{ color: 'var(--text-on-dark-muted)' }}
              >
                {HOME_CONTENT.closing.body}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <TactileLinkButton href="/iletisim" variant="on-dark">
                  İletişim Formuna Git
                </TactileLinkButton>
                <TactileLinkButton
                  href={whatsapp.href}
                  external={whatsapp.isExternal}
                  variant="on-dark-outline"
                >
                  WhatsApp&apos;tan Yazın
                </TactileLinkButton>
              </div>
            </CalmReveal>

            <CalmReveal delay={0.1} className="lg:col-span-5">
              <div
                className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border"
                style={{
                  borderColor: 'var(--border-on-dark-strong)',
                  boxShadow: 'var(--shadow-portrait-dark)',
                }}
              >
                <Image
                  src={assetPath('/images/editorial-light-paper.jpg')}
                  alt="Derin gölgeden süzülen sıcak gün ışığı ve mimari kemer"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </CalmReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
