'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { HOME_CONTENT } from '@/content/home';
import { assetPath } from '@/lib/asset-path';
import { CalmReveal } from '@/components/motion/MotionPrimitives';
import { useContactDrawer } from '@/components/contact/ContactDrawerContext';

export function FirstSessionSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const { openDrawer } = useContactDrawer();
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const photoScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.0]);

  const progressWidth = `${((activeIndex + 1) / HOME_CONTENT.firstSession.stages.length) * 100}%`;

  return (
    <section
      ref={sectionRef}
      className="border-y py-20 md:py-28"
      style={{
        backgroundColor: 'var(--surface-sage)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <CalmReveal className="lg:col-span-5">
            <p
              className="text-base italic"
              style={{
                fontFamily: 'var(--font-display), Georgia, serif',
                color: 'var(--accent-botanical-text)',
              }}
            >
              Süreç Nasıl İşler?
            </p>
            <h2 className="mt-2 text-3xl font-light leading-[1.1] sm:text-4xl lg:text-[2.9rem]">
              {HOME_CONTENT.firstSession.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {HOME_CONTENT.firstSession.intro}
            </p>

            <div
              className="relative mt-8 aspect-[16/10] w-full overflow-hidden rounded-2xl border"
              style={{
                borderColor: 'var(--border-strong)',
                boxShadow: 'var(--shadow-subtle)',
              }}
            >
              <motion.div
                style={prefersReduced ? undefined : { scale: photoScale }}
                className="relative h-full w-full"
              >
                <Image
                  src={assetPath('/images/editorial-sanctuary.jpg')}
                  alt="Gün ışığı alan sakin terapi odası"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </motion.div>
            </div>
          </CalmReveal>

          <CalmReveal delay={0.1} className="lg:col-span-7">
            <div
              className="mb-5 h-1 w-full overflow-hidden rounded-full"
              style={{ backgroundColor: 'var(--border-subtle)' }}
              aria-hidden="true"
            >
              <motion.div
                animate={{ width: progressWidth }}
                transition={
                  prefersReduced
                    ? { duration: 0 }
                    : { duration: 0.38, ease: [0.16, 1, 0.3, 1] }
                }
                className="h-full rounded-full"
                style={{ backgroundColor: 'var(--color-terracotta)' }}
              />
            </div>

            <ol className="space-y-4">
              {HOME_CONTENT.firstSession.stages.map((stage, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <li key={stage.label}>
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-pressed={isActive}
                      className="relative block w-full rounded-xl border p-6 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:-outline-offset-2 md:p-7"
                      style={{
                        backgroundColor: isActive ? 'var(--surface-inverse)' : 'var(--surface-card)',
                        borderColor: isActive ? 'var(--surface-inverse)' : 'var(--border-subtle)',
                        color: isActive ? 'var(--text-on-dark)' : 'var(--text-primary)',
                      }}
                    >
                      {isActive && !prefersReduced && (
                        <motion.span
                          layoutId="active-stage-accent"
                          aria-hidden="true"
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute bottom-5 left-0 top-5 w-1 rounded-r-full"
                          style={{ backgroundColor: 'var(--color-gold)' }}
                        />
                      )}
                      <div className="flex items-baseline justify-between gap-4">
                        <h3
                          className="text-xl font-normal md:text-2xl"
                          style={{
                            color: isActive ? 'var(--text-on-dark)' : 'var(--text-heading)',
                          }}
                        >
                          {stage.label}
                        </h3>
                        <span
                          className="text-xs font-medium"
                          style={{
                            color: isActive ? 'var(--color-gold)' : 'var(--accent-botanical-text)',
                          }}
                        >
                          Adım {idx + 1}
                        </span>
                      </div>
                      <p
                        className="mt-2.5 text-sm leading-[1.75] md:text-base"
                        style={{
                          color: isActive ? 'var(--text-on-dark-muted)' : 'var(--text-secondary)',
                        }}
                      >
                        {stage.text}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="mt-7">
              <button
                type="button"
                onClick={() => openDrawer({ preference: 'ankara' })}
                className="inline-flex min-h-[48px] items-center justify-center rounded-md px-6 py-3 text-sm font-semibold transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.97]"
                style={{
                  backgroundColor: 'var(--button-primary-bg)',
                  color: 'var(--button-primary-text)',
                }}
              >
                İlk Değerlendirme Talebi Oluştur
              </button>
            </div>
          </CalmReveal>
        </div>
      </div>
    </section>
  );
}
