import React from 'react';
import { HOME_CONTENT } from '@/content/home';
import { WaveDivider } from '@/components/svg/OrganicShapes';
import { CalmReveal, TactileLinkButton } from '@/components/motion/MotionPrimitives';
import { buildWhatsAppHref } from '@/lib/whatsapp';
import type { SiteSettings } from '@/sanity/queries';

export function ClosingContactBand({ settings }: { settings: SiteSettings }) {
  const whatsapp = buildWhatsAppHref(settings.whatsappNumber, settings.whatsappPrefill);

  return (
    <div>
      <WaveDivider
        topColor="var(--surface-subtle)"
        bottomColor="var(--surface-inverse)"
        accentLayer="var(--color-ochre)"
        warmLayer="var(--color-sienna)"
      />
      <section
        className="py-16 md:py-24"
        style={{
          backgroundColor: 'var(--surface-inverse)',
          color: 'var(--text-on-dark)',
        }}
      >
        <div className="editorial-container">
          <CalmReveal className="max-w-2xl">
            <h2
              className="text-3xl font-medium leading-tight md:text-4xl"
              style={{ color: 'var(--text-on-dark)' }}
            >
              {HOME_CONTENT.closing.heading}
            </h2>
            <p
              className="mt-4 text-base leading-relaxed md:text-lg"
              style={{ color: 'var(--text-on-dark-muted)' }}
            >
              {HOME_CONTENT.closing.body}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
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
        </div>
      </section>
    </div>
  );
}
