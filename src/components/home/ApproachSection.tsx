import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { HOME_CONTENT } from '@/content/home';
import {
  CalmReveal,
  StaggerGroup,
  StaggerItem,
  TactileCard,
} from '@/components/motion/MotionPrimitives';
import { WaveDivider } from '@/components/svg/OrganicShapes';

const CARD_ACCENTS = [
  'var(--color-sienna)',
  'var(--color-olive)',
  'var(--color-ochre)',
];

export function ApproachSection() {
  return (
    <div>
      <WaveDivider
        topColor="var(--surface-page)"
        bottomColor="var(--surface-subtle)"
        accentLayer="var(--color-parchment)"
        warmLayer="var(--color-ochre)"
      />
      <section
        className="border-b py-16 md:py-24"
        style={{
          backgroundColor: 'var(--surface-subtle)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
            <CalmReveal className="lg:col-span-5">
              <h2 className="text-3xl font-medium leading-tight md:text-4xl">
                {HOME_CONTENT.approach.heading}
              </h2>
              <p className="mt-5 text-base leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                {HOME_CONTENT.approach.lead}
              </p>

              <div
                className="relative mt-7 aspect-[16/10] w-full overflow-hidden rounded-2xl border"
                style={{
                  borderColor: 'var(--border-subtle)',
                  boxShadow: 'var(--shadow-subtle)',
                }}
              >
                <Image
                  src="/images/3.jpeg"
                  alt="Ahşap duvara yansıyan sıcak pencere ışığı"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>

              <div className="mt-6">
                <Link
                  href="/hakkimda"
                  className="inline-flex min-h-[44px] items-center text-sm font-semibold underline underline-offset-4 hover:decoration-2"
                  style={{ color: 'var(--accent-primary-hover)' }}
                >
                  Hakkımda sayfasını inceleyin
                </Link>
              </div>
            </CalmReveal>

            <StaggerGroup className="space-y-5 lg:col-span-7">
              {HOME_CONTENT.approach.highlights.map((item, idx) => (
                <StaggerItem key={item.title}>
                  <TactileCard
                    className="rounded-2xl border p-6 md:p-7"
                    style={{
                      backgroundColor: 'var(--surface-card)',
                      borderColor: 'var(--border-subtle)',
                      borderTopWidth: '3px',
                      borderTopColor: CARD_ACCENTS[idx % CARD_ACCENTS.length],
                      boxShadow: 'var(--shadow-subtle)',
                    }}
                  >
                    <h3 className="text-xl font-medium md:text-2xl">{item.title}</h3>
                    <p
                      className="prose-measure mt-2.5 text-base leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {item.text}
                    </p>
                  </TactileCard>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>
    </div>
  );
}
