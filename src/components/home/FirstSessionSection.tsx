import React from 'react';
import Image from 'next/image';
import { HOME_CONTENT } from '@/content/home';
import {
  CalmReveal,
  StaggerGroup,
  StaggerItem,
  TactileCard,
} from '@/components/motion/MotionPrimitives';

const STAGE_ACCENTS = [
  'var(--color-sienna)',
  'var(--color-ochre)',
  'var(--color-olive)',
];

export function FirstSessionSection() {
  return (
    <section
      className="border-t py-16 md:py-24"
      style={{
        backgroundColor: 'var(--surface-subtle)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <CalmReveal className="lg:col-span-6">
            <h2 className="text-3xl font-medium leading-tight md:text-4xl">
              {HOME_CONTENT.firstSession.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {HOME_CONTENT.firstSession.intro}
            </p>
          </CalmReveal>

          <CalmReveal delay={0.08} className="lg:col-span-6">
            <div
              className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border"
              style={{
                borderColor: 'var(--border-subtle)',
                boxShadow: 'var(--shadow-subtle)',
              }}
            >
              <Image
                src="/images/1.jpeg"
                alt="Açık tarla kenarında dinginlik hissi veren ahşap sandalye"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
          </CalmReveal>
        </div>

        <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {HOME_CONTENT.firstSession.stages.map((stage, idx) => (
            <StaggerItem key={stage.label}>
              <TactileCard
                className="h-full rounded-2xl border p-6 md:p-7"
                style={{
                  backgroundColor: 'var(--surface-card)',
                  borderColor: 'var(--border-subtle)',
                  borderTopWidth: '4px',
                  borderTopColor: STAGE_ACCENTS[idx % STAGE_ACCENTS.length],
                  boxShadow: 'var(--shadow-subtle)',
                }}
              >
                <h3 className="text-xl font-medium">{stage.label}</h3>
                <p
                  className="mt-3 text-sm leading-relaxed md:text-base"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {stage.text}
                </p>
              </TactileCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
