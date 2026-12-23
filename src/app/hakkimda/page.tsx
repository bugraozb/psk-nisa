import React from 'react';
import Image from 'next/image';
import type { Metadata } from 'next';
import { ABOUT_CONTENT } from '@/content/about';
import {
  CalmReveal,
  StaggerGroup,
  StaggerItem,
  TactileLinkButton,
} from '@/components/motion/MotionPrimitives';
import { HeroOrganicFrame } from '@/components/svg/OrganicShapes';
import { PageBanner } from '@/components/layout/PageBanner';
import { getSiteSettings } from '@/sanity/queries';
import { buildWhatsAppHref } from '@/lib/whatsapp';
import { assetPath } from '@/lib/asset-path';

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
    <main id="icerik">
      <PageBanner
        italicNote="Hacettepe Üniversitesi Klinik Psikoloji — Türk Psikologlar Derneği Üyesi"
        title={ABOUT_CONTENT.title}
        description={ABOUT_CONTENT.intro}
      />

      <div className="editorial-container py-16 md:py-24">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
          <CalmReveal className="relative lg:sticky lg:top-28 lg:self-start">
            <HeroOrganicFrame className="pointer-events-none absolute -inset-3 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)]" />
            <div
              className="arch-frame relative aspect-[4/4.9] w-full overflow-hidden border"
              style={{
                borderColor: 'var(--border-strong)',
                boxShadow: 'var(--shadow-subtle)',
                backgroundColor: 'var(--surface-subtle)',
              }}
            >
              <Image
                src={assetPath('/images/portre.jpeg')}
                alt="Klinik Psikolog Nisanur Aygün portre fotoğrafı"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 34vw"
                className="object-cover object-top"
              />
            </div>

            <div
              className="mt-6 rounded-xl p-6 text-sm"
              style={{
                backgroundColor: 'var(--surface-sage)',
                color: 'var(--color-forest)',
              }}
            >
              <p className="font-semibold">Çankaya, Ankara &amp; Online</p>
              <p className="mt-1.5 leading-relaxed">
                Yetişkin bireysel psikoterapi çalışmaları Bilişsel Davranışçı Terapi (BDT)
                yönelimiyle yürütülmektedir.
              </p>
            </div>
          </CalmReveal>

          <div className="min-w-0">
            <div
              className="prose-measure space-y-5 text-base leading-[1.85] md:text-[1.0625rem]"
              style={{ color: 'var(--text-primary)' }}
            >
              {ABOUT_CONTENT.biographyParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <section className="mt-14">
              <h2 className="text-3xl font-light">Eğitim</h2>
              <StaggerGroup className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {ABOUT_CONTENT.education.map((edu) => (
                  <StaggerItem key={edu.title}>
                    <div
                      className="h-full border-t pt-5"
                      style={{ borderColor: 'var(--border-strong)' }}
                    >
                      <p
                        className="text-xl font-normal"
                        style={{
                          fontFamily: 'var(--font-display), Georgia, serif',
                          color: 'var(--text-heading)',
                        }}
                      >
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
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </section>

            <section className="mt-14">
              <h2 className="text-3xl font-light">Terapi eğitimleri ve süpervizyon</h2>
              <ul
                className="mt-5 divide-y border-t text-base leading-relaxed"
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                {ABOUT_CONTENT.trainingsAndSupervision.map((item) => (
                  <li
                    key={item}
                    className="py-4"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-14">
              <h2 className="text-3xl font-light">Akademik ve araştırma deneyimi</h2>
              <div className="mt-5 space-y-6">
                {ABOUT_CONTENT.researchAndAcademic.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl p-6"
                    style={{ backgroundColor: 'var(--surface-subtle)' }}
                  >
                    <h3 className="text-xl font-normal">{item.title}</h3>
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

            <section className="mt-14">
              <h2 className="text-3xl font-light">Gönüllü çalışmalar ve mesleki üyelik</h2>
              <ul
                className="mt-5 divide-y border-t text-base leading-relaxed"
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                {ABOUT_CONTENT.volunteeringAndMembership.map((item) => (
                  <li
                    key={item}
                    className="py-4"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <div className="mt-12 flex flex-wrap gap-4">
              <TactileLinkButton href="/iletisim" variant="primary">
                İlk Değerlendirme Talebi
              </TactileLinkButton>
              <TactileLinkButton
                href={whatsapp.href}
                external={whatsapp.isExternal}
                variant="gold"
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
