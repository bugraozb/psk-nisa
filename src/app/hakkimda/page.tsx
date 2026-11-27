import React from 'react';
import Image from 'next/image';
import type { Metadata } from 'next';
import { ABOUT_CONTENT } from '@/content/about';
import {
  CalmReveal,
  StaggerGroup,
  StaggerItem,
  TactileCard,
  TactileLinkButton,
} from '@/components/motion/MotionPrimitives';
import { HeroOrganicFrame } from '@/components/svg/OrganicShapes';
import { getSiteSettings } from '@/sanity/queries';
import { buildWhatsAppHref } from '@/lib/whatsapp';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Hakkımda — Klinik Psikolog Nisanur Aygün',
  description:
    'Ankara Çankaya klinik psikolog: Hacettepe Üniversitesi Klinik Psikoloji mezunu Nisanur Aygün’ün BDT eğitimleri, süpervizyon, TÜBİTAK araştırması ve gönüllü çalışmaları.',
  alternates: { canonical: '/hakkimda' },
  openGraph: {
    title: 'Hakkımda — Klinik Psikolog Nisanur Aygün',
    description:
      'Hacettepe Üniversitesi Klinik Psikoloji, BDT yönelimli yetişkin bireysel psikoterapi.',
    url: 'https://nisaaygun.com/hakkimda',
  },
};

export default async function AboutPage() {
  const settings = await getSiteSettings();
  const whatsapp = buildWhatsAppHref(settings.whatsappNumber, settings.whatsappPrefill);

  return (
    <main id="icerik" className="py-14 md:py-20">
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <CalmReveal className="relative lg:sticky lg:top-28 lg:self-start">
            <HeroOrganicFrame className="pointer-events-none absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)]" />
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
                alt="Klinik Psikolog Nisanur Aygün portre fotoğrafı"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 38vw"
                className="object-cover object-top"
              />
            </div>

            <div
              className="relative mt-6 rounded-2xl border p-5 text-sm"
              style={{
                backgroundColor: 'var(--color-parchment)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--color-oxblood)',
              }}
            >
              <p className="font-semibold">Türk Psikologlar Derneği Üyesi</p>
              <p className="mt-1 opacity-90">
                Hacettepe Üniversitesi Klinik Psikoloji • BDT Yönelimli Yetişkin Psikoterapisi
              </p>
            </div>
          </CalmReveal>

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

            <div className="prose-measure mt-8 space-y-5 text-base leading-[1.8]" style={{ color: 'var(--text-primary)' }}>
              {ABOUT_CONTENT.biographyParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <section className="mt-12">
              <h2 className="text-2xl font-medium md:text-3xl">Eğitim</h2>
              <StaggerGroup className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {ABOUT_CONTENT.education.map((edu, idx) => (
                  <StaggerItem key={edu.title}>
                    <TactileCard
                      className="h-full rounded-2xl border p-6"
                      style={{
                        backgroundColor: 'var(--surface-card)',
                        borderColor: 'var(--border-subtle)',
                        borderTopWidth: '3px',
                        borderTopColor:
                          idx === 0 ? 'var(--color-sienna)' : 'var(--color-olive)',
                        boxShadow: 'var(--shadow-subtle)',
                      }}
                    >
                      <p className="text-lg font-medium" style={{ color: 'var(--text-heading)' }}>
                        {edu.title}
                      </p>
                      <p
                        className="mt-1 text-sm font-semibold"
                        style={{ color: 'var(--accent-primary-hover)' }}
                      >
                        {edu.institution}
                      </p>
                      <p
                        className="mt-2.5 text-sm leading-relaxed"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {edu.note}
                      </p>
                    </TactileCard>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </section>

            <section className="mt-12">
              <h2 className="text-2xl font-medium md:text-3xl">Terapi eğitimleri ve süpervizyon</h2>
              <ul className="mt-5 space-y-3 text-base leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                {ABOUT_CONTENT.trainingsAndSupervision.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-xl border px-5 py-4"
                    style={{
                      backgroundColor: 'var(--surface-subtle)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: 'var(--color-sienna)' }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-12">
              <h2 className="text-2xl font-medium md:text-3xl">Akademik ve araştırma deneyimi</h2>
              <div className="mt-5 space-y-4">
                {ABOUT_CONTENT.researchAndAcademic.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border p-6"
                    style={{
                      backgroundColor: 'var(--surface-card)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <h3 className="text-lg font-medium">{item.title}</h3>
                    <p
                      className="prose-measure mt-2 text-sm leading-relaxed md:text-base"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-12">
              <h2 className="text-2xl font-medium md:text-3xl">Gönüllü çalışmalar ve mesleki üyelik</h2>
              <ul className="mt-5 space-y-3 text-base leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                {ABOUT_CONTENT.volunteeringAndMembership.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-xl border px-5 py-4"
                    style={{
                      backgroundColor: 'var(--surface-card)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: 'var(--color-olive)' }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <div className="mt-12 flex flex-wrap gap-3.5">
              <TactileLinkButton href="/iletisim" variant="primary">
                İlk Değerlendirme Talebi
              </TactileLinkButton>
              <TactileLinkButton
                href={whatsapp.href}
                external={whatsapp.isExternal}
                variant="ochre"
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
