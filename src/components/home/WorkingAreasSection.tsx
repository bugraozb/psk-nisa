import React from 'react';
import Link from 'next/link';
import { WORKING_AREAS } from '@/content/areas';
import { CalmReveal } from '@/components/motion/MotionPrimitives';
import { WorkingAreasAtelier } from './WorkingAreasAtelier';

export function WorkingAreasSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="editorial-container">
        <CalmReveal className="flex flex-col justify-between gap-4 pb-10 md:flex-row md:items-end md:pb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-light leading-tight sm:text-4xl lg:text-[2.85rem]">
              Çalışma alanları
            </h2>
            <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Yetişkin bireysel psikoterapi kapsamında çalışılan başlıca alanları incelemek için
              satırların üzerine gelin veya dokunun.
            </p>
          </div>
          <Link
            href="/calisma-alanlari"
            className="inline-flex min-h-[44px] shrink-0 items-center text-sm font-semibold underline underline-offset-4 hover:decoration-2"
            style={{ color: 'var(--accent-primary-hover)' }}
          >
            Tüm çalışma alanları
          </Link>
        </CalmReveal>

        <WorkingAreasAtelier areas={WORKING_AREAS} />
      </div>
    </section>
  );
}
