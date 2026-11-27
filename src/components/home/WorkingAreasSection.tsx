import React from 'react';
import Link from 'next/link';
import { WORKING_AREAS } from '@/content/areas';
import { CalmReveal, TactileDisclosure } from '@/components/motion/MotionPrimitives';

export function WorkingAreasSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="editorial-container">
        <CalmReveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <h2 className="text-3xl font-medium leading-tight md:text-4xl">
                Çalışma alanları
              </h2>
              <p className="mt-4 text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Yetişkin bireysel psikoterapi kapsamında sık çalışılan başlıklara göz atmak için
                satırları açabilirsiniz.
              </p>
              <div className="mt-6">
                <Link
                  href="/calisma-alanlari"
                  className="inline-flex min-h-[44px] items-center text-sm font-semibold underline underline-offset-4 transition-opacity hover:opacity-75"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  Tüm çalışma alanları
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8">
              <TactileDisclosure items={WORKING_AREAS} />
            </div>
          </div>
        </CalmReveal>
      </div>
    </section>
  );
}
