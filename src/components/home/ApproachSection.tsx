'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { HOME_CONTENT } from '@/content/home';
import { assetPath } from '@/lib/asset-path';
import { CalmReveal, StaggerGroup, StaggerItem } from '@/components/motion/MotionPrimitives';

export function ApproachSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Scroll-scrubbed expanding cinema stage + subtle opposing quote depth
  const stageScale = useTransform(scrollYProgress, [0, 0.45], [0.92, 1]);
  const imageScale = useTransform(scrollYProgress, [0, 0.7], [1.1, 1.0]);
  const quoteY = useTransform(scrollYProgress, [0, 1], [22, -18]);

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-28"
      style={{
        backgroundColor: 'var(--surface-sage)',
        color: 'var(--text-primary)',
      }}
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <CalmReveal className="lg:col-span-6">
            <p
              className="text-base italic"
              style={{
                fontFamily: 'var(--font-display), Georgia, serif',
                color: 'var(--accent-botanical-text)',
              }}
            >
              Klinik Yaklaşım
            </p>
            <h2 className="mt-2.5 text-3xl font-light leading-[1.08] sm:text-4xl lg:text-[3.15rem]">
              {HOME_CONTENT.approach.heading}
            </h2>
            <p
              className="prose-measure mt-6 text-base leading-[1.82] md:text-lg"
              style={{ color: 'var(--text-primary)' }}
            >
              {HOME_CONTENT.approach.lead}
            </p>
            <div className="mt-8">
              <Link
                href="/hakkimda"
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold underline underline-offset-4 hover:decoration-2"
                style={{ color: 'var(--accent-primary-hover)' }}
              >
                <span>Hakkımda sayfasını inceleyin</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </CalmReveal>

          <CalmReveal delay={0.1} className="relative lg:col-span-6">
            <motion.div
              style={
                prefersReduced
                  ? {
                      borderColor: 'var(--border-strong)',
                      boxShadow: 'var(--shadow-subtle)',
                    }
                  : {
                      scale: stageScale,
                      borderColor: 'var(--border-strong)',
                      boxShadow: 'var(--shadow-subtle)',
                    }
              }
              className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border will-change-transform"
            >
              <motion.div
                style={prefersReduced ? undefined : { scale: imageScale }}
                className="relative h-full w-full"
              >
                <Image
                  src={assetPath('/images/editorial-sanctuary.jpg')}
                  alt="Gün ışığı alan, sakin ve sıcak psikoterapi odası atmosferi"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </motion.div>
            </motion.div>

            <motion.div
              style={
                prefersReduced
                  ? {
                      backgroundColor: 'var(--surface-inverse)',
                      color: 'var(--text-on-dark)',
                      boxShadow: 'var(--shadow-elevated)',
                    }
                  : {
                      y: quoteY,
                      backgroundColor: 'var(--surface-inverse)',
                      color: 'var(--text-on-dark)',
                      boxShadow: 'var(--shadow-elevated)',
                    }
              }
              className="dark-surface mt-4 rounded-xl p-6 sm:relative sm:z-10 sm:ml-auto sm:-mt-12 sm:max-w-md md:p-7"
            >
              <p
                className="text-lg italic leading-relaxed md:text-xl"
                style={{
                  fontFamily: 'var(--font-display), Georgia, serif',
                  color: 'var(--text-on-dark)',
                }}
              >
                “Terapi, yaşadığınız döngüleri yargılanmadan anlamlandırmak ve kendi yaşamınızla
                daha sağlam bir ilişki kurmak için açılan düzenli bir alandır.”
              </p>
              <p className="mt-3 text-xs" style={{ color: 'var(--color-gold)' }}>
                Klinik Psikolog Nisanur Aygün — Hacettepe Üniversitesi
              </p>
            </motion.div>
          </CalmReveal>
        </div>

        <StaggerGroup className="mt-16 grid grid-cols-1 gap-8 md:mt-20 md:grid-cols-3 md:gap-10">
          {HOME_CONTENT.approach.highlights.map((item, idx) => (
            <StaggerItem key={item.title}>
              <div
                className="border-t pt-6"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                <span
                  className="text-xs font-semibold"
                  style={{ color: 'var(--accent-botanical-text)' }}
                >
                  0{idx + 1}
                </span>
                <h3 className="mt-2 text-2xl font-normal md:text-[1.65rem]">{item.title}</h3>
                <p
                  className="mt-3 text-sm leading-[1.75] md:text-base"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {item.text}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
