'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';

const TOP_ITEMS = [
  'Hacettepe Üniversitesi Klinik Psikoloji',
  'Bilişsel Davranışçı Terapi (BDT)',
  'Yetişkin Bireysel Psikoterapi',
  'Çankaya, Ankara Yüz Yüze',
];

const BOTTOM_ITEMS = [
  'TÜBİTAK-1002 Araştırması',
  'Türk Psikologlar Derneği Üyesi',
  'Türkiye & Yurt Dışı Online Görüşme',
  'Bilimsel ve Etik Çerçeve',
];

export function KineticRibbon() {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const xLeft = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);
  const xRight = useTransform(scrollYProgress, [0, 1], ['-8%', '2%']);

  return (
    <div
      ref={ref}
      aria-label="Akademik ve klinik çerçeve özeti"
      className="dark-surface overflow-hidden border-y py-6 md:py-7"
      style={{
        backgroundColor: 'var(--surface-inverse)',
        borderColor: 'var(--border-on-dark)',
        color: 'var(--text-on-dark)',
      }}
    >
      <div className="space-y-2.5">
        <motion.div
          style={prefersReduced ? undefined : { x: xLeft }}
          className="flex w-max items-center gap-7 whitespace-nowrap pl-6"
        >
          {[...TOP_ITEMS, ...TOP_ITEMS].map((item, idx) => (
            <span
              key={`top-${idx}`}
              className="flex items-center gap-7 text-xl font-light italic tracking-tight md:text-2xl"
              style={{
                fontFamily: 'var(--font-display), Georgia, serif',
                color: 'var(--text-on-dark)',
              }}
            >
              <span>{item}</span>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: 'var(--color-gold)' }}
              />
            </span>
          ))}
        </motion.div>

        <motion.div
          style={prefersReduced ? undefined : { x: xRight }}
          className="flex w-max items-center gap-7 whitespace-nowrap pl-6"
        >
          {[...BOTTOM_ITEMS, ...BOTTOM_ITEMS].map((item, idx) => (
            <span
              key={`bottom-${idx}`}
              className="flex items-center gap-7 text-xs font-medium tracking-wide md:text-sm"
              style={{ color: 'var(--text-on-dark-muted)' }}
            >
              <span>{item}</span>
              <span
                aria-hidden="true"
                className="h-px w-6"
                style={{ backgroundColor: 'var(--border-on-dark-strong)' }}
              />
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
