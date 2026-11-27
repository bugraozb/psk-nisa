import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { WORKING_AREAS } from '@/content/areas';
import { CalmReveal, TactileDisclosure } from '@/components/motion/MotionPrimitives';

export function WorkingAreasSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <CalmReveal className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-3xl font-medium leading-tight md:text-4xl">
              Çalışma alanları
            </h2>
            <p className="mt-4 text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Yetişkin bireysel psikoterapi kapsamında sık çalışılan başlıklara göz atmak için
              satırları açabilirsiniz.
            </p>

            <div
              className="relative mt-7 aspect-[4/3] w-full overflow-hidden rounded-2xl border"
              style={{
                borderColor: 'var(--border-subtle)',
                boxShadow: 'var(--shadow-subtle)',
              }}
            >
              <Image
                src="/images/5.jpeg"
                alt="Zeytin yeşili suda ışık huzmeleri arasında yüzen turuncu balıklar"
                fill
                sizes="(max-width: 1024px) 100vw, 32vw"
                className="object-cover"
              />
            </div>

            <div className="mt-6">
              <Link
                href="/calisma-alanlari"
                className="inline-flex min-h-[44px] items-center text-sm font-semibold underline underline-offset-4 hover:decoration-2"
                style={{ color: 'var(--accent-primary-hover)' }}
              >
                Tüm çalışma alanları
              </Link>
            </div>
          </CalmReveal>

          <CalmReveal delay={0.08} className="lg:col-span-8">
            <TactileDisclosure items={WORKING_AREAS} />
          </CalmReveal>
        </div>
      </div>
    </section>
  );
}
