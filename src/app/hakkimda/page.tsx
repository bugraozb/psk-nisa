import React from 'react';
import type { Metadata } from 'next';
import { ABOUT_CONTENT } from '@/content/about';
import { TactileLinkButton } from '@/components/motion/MotionPrimitives';
import { getSiteSettings } from '@/sanity/queries';
import { buildWhatsAppHref } from '@/lib/whatsapp';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Hakkımda',
  description:
    'Klinik Psikolog Nisa Aygün hakkında bilgi, eğitim geçmişi ve yetişkin bireysel psikoterapi yaklaşımı.',
  alternates: { canonical: '/hakkimda' },
};

export default async function AboutPage() {
  const settings = await getSiteSettings();
  const whatsapp = buildWhatsAppHref(settings.whatsappNumber, settings.whatsappPrefill);

  return (
    <main id="icerik" className="py-14 md:py-20">
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <div
              className="flex aspect-[4/5] w-full flex-col items-center justify-center rounded-2xl border p-8 text-center"
              style={{
                backgroundColor: 'var(--surface-subtle)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <span
                className="text-2xl font-medium"
                style={{
                  fontFamily: 'var(--font-display), Georgia, serif',
                  color: 'var(--text-heading)',
                }}
              >
                NA
              </span>
              <p className="mt-4 text-sm font-semibold" style={{ color: 'var(--text-heading)' }}>
                [FOTOĞRAF: Nisa Aygün Portre]
              </p>
              <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
                Hakkımda sayfası portre alanı
              </p>
            </div>
          </div>

          <div className="min-w-0">
            <h1 className="text-4xl font-medium leading-tight md:text-5xl">
              {ABOUT_CONTENT.title}
            </h1>
            <p
              className="prose-measure mt-5 text-lg leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              {ABOUT_CONTENT.intro}
            </p>

            <div
              className="prose-measure mt-8 rounded-xl border p-6 text-base leading-relaxed"
              style={{
                backgroundColor: 'var(--surface-card)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              {ABOUT_CONTENT.biographyPlaceholder}
            </div>

            <section className="mt-12">
              <h2 className="text-2xl font-medium md:text-3xl">Eğitim</h2>
              <ul className="mt-5 divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
                {ABOUT_CONTENT.education.map((edu) => (
                  <li
                    key={edu.title}
                    className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <div>
                      <p className="font-medium" style={{ color: 'var(--text-heading)' }}>
                        {edu.title}
                      </p>
                      <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {edu.institution}
                      </p>
                    </div>
                    <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                      {edu.period}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-12">
              <h2 className="text-2xl font-medium md:text-3xl">Terapi eğitimleri ve yaklaşım</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-base" style={{ color: 'var(--text-primary)' }}>
                {ABOUT_CONTENT.trainings.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p
                className="prose-measure mt-5 text-base leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {ABOUT_CONTENT.clinicalStance}
              </p>
            </section>

            <div className="mt-10 flex flex-wrap gap-3.5">
              <TactileLinkButton href="/iletisim" variant="primary">
                İlk Değerlendirme Talebi
              </TactileLinkButton>
              <TactileLinkButton
                href={whatsapp.href}
                external={whatsapp.isExternal}
                variant="secondary"
              >
                WhatsApp&apos;tan Yazın
              </TactileLinkButton>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
