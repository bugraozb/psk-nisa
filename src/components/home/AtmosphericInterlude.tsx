'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { assetPath } from '@/lib/asset-path';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';

export function AtmosphericInterlude() {
  const ref = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1.0, 1.1]);
  const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);
  const quoteShift = useTransform(scrollYProgress, [0, 1], [18, -18]);

  return (
    <section
      ref={ref}
      aria-label="Terapi yaklaşımı alıntısı"
      className="dark-surface relative flex min-h-[360px] items-center overflow-hidden py-18 md:min-h-[440px] md:py-24"
      style={{ backgroundColor: 'var(--surface-inverse-deep)' }}
    >
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { scale, y }}
        className="pointer-events-none absolute inset-0"
      >
        <Image
          src={assetPath('/images/editorial-light-paper.jpg')}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-45"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'var(--interlude-scrim)' }}
        />
      </motion.div>

      {/* Breathing geometric sanctuary ring */}
      <div
        aria-hidden="true"
        className="ambient-breath pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full border md:h-[440px] md:w-[440px]"
        style={{ borderColor: 'var(--border-on-dark-strong)' }}
      />

      <div className="editorial-container relative z-10">
        <motion.div
          style={prefersReduced ? undefined : { y: quoteShift }}
          className="mx-auto max-w-3xl text-center"
        >
          <p
            className="text-2xl font-light italic leading-[1.3] sm:text-3xl md:text-[2.65rem]"
            style={{
              fontFamily: 'var(--font-display), Georgia, serif',
              color: 'var(--text-on-dark)',
            }}
          >
            “Zihnin hızlandığı anlarda durup ne olduğunu görebilmek, değişimin ilk adımıdır.”
          </p>
          <p
            className="mt-6 text-xs font-medium tracking-wide md:text-sm"
            style={{ color: 'var(--color-gold)' }}
          >
            Bilişsel Davranışçı Terapi — Yetişkin Bireysel Psikoterapi
          </p>
        </motion.div>
      </div>
    </section>
  );
}
