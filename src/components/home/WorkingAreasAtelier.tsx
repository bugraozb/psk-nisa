'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import type { WorkingAreaItem } from '@/content/areas';
import { assetPath } from '@/lib/asset-path';
import { useContactDrawer } from '@/components/contact/ContactDrawerContext';

const AREA_IMAGES: Record<string, { src: string; alt: string }> = {
  'kaygi-ve-stres': {
    src: assetPath('/images/5.jpeg'),
    alt: 'Zeytin yeşili suda ışık huzmeleri arasında sakin bir akış',
  },
  'duygu-durum-ve-depresyon': {
    src: assetPath('/images/editorial-light-paper.jpg'),
    alt: 'Derin gölgeden süzülen sıcak gün ışığı ve mimari kemer',
  },
  'iliskiler-ve-sinirlar': {
    src: assetPath('/images/editorial-sanctuary.jpg'),
    alt: 'Gün ışığı alan sakin ve güvenli terapi odası atmosferi',
  },
  'oz-deger-ve-mukemmeliyetcilik': {
    src: assetPath('/images/editorial-botanical-study.jpg'),
    alt: 'Gün ışığı altında açık defter, pirinç kalem ve zeytin dalı gölgesi',
  },
  'yasam-gecisleri-ve-yas': {
    src: assetPath('/images/3.jpeg'),
    alt: 'Ahşap duvara düşen sıcak gün batımı pencere ışığı',
  },
};

export function WorkingAreasAtelier({ areas }: { areas: WorkingAreaItem[] }) {
  const [activeId, setActiveId] = useState<string>(areas[0]?.id ?? '');
  const [mobileOpenId, setMobileOpenId] = useState<string | null>(areas[0]?.id ?? null);
  const [spotlight, setSpotlight] = useState<{ id: string; x: number; y: number } | null>(null);
  const prefersReduced = useReducedMotion();
  const { openDrawer } = useContactDrawer();

  const activeArea = areas.find((a) => a.id === activeId) ?? areas[0];
  const activeImage = AREA_IMAGES[activeArea.id] ?? AREA_IMAGES['kaygi-ve-stres'];

  function handleRowMove(id: string, e: React.MouseEvent<HTMLDivElement>) {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlight({
      id,
      x: Math.round(e.clientX - rect.left),
      y: Math.round(e.clientY - rect.top),
    });
  }

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
      <div className="border-t lg:col-span-7" style={{ borderColor: 'var(--border-strong)' }}>
        {areas.map((area, idx) => {
          const isDesktopActive = activeArea.id === area.id;
          const isMobileOpen = mobileOpenId === area.id;
          const image = AREA_IMAGES[area.id] ?? AREA_IMAGES['kaygi-ve-stres'];
          const rowSpot = spotlight?.id === area.id ? spotlight : null;

          return (
            <div
              key={area.id}
              className="relative overflow-hidden border-b transition-colors duration-200"
              style={{ borderColor: 'var(--border-subtle)' }}
              onMouseEnter={() => setActiveId(area.id)}
              onMouseMove={(e) => handleRowMove(area.id, e)}
              onMouseLeave={() => setSpotlight((prev) => (prev?.id === area.id ? null : prev))}
            >
              {/* Cursor-tracking warm botanical spotlight glow (desktop) */}
              {rowSpot && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 hidden lg:block"
                  style={{
                    background: `radial-gradient(280px circle at ${rowSpot.x}px ${rowSpot.y}px, var(--spotlight-glow), transparent 72%)`,
                  }}
                />
              )}

              {isDesktopActive && !prefersReduced && (
                <motion.span
                  layoutId="active-area-rule"
                  aria-hidden="true"
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="pointer-events-none absolute -bottom-px left-0 right-0 hidden h-[2px] lg:block"
                  style={{ backgroundColor: 'var(--color-terracotta)' }}
                />
              )}

              <button
                type="button"
                aria-expanded={isMobileOpen}
                onClick={() => {
                  setActiveId(area.id);
                  setMobileOpenId(isMobileOpen ? null : area.id);
                }}
                className="group relative z-10 flex w-full items-center justify-between gap-4 py-6 text-left focus-visible:outline-2 focus-visible:-outline-offset-2"
              >
                <span className="flex items-baseline gap-4">
                  <span
                    className="text-xs font-semibold tabular-nums"
                    style={{
                      color: isDesktopActive
                        ? 'var(--accent-primary-hover)'
                        : 'var(--accent-botanical-text)',
                    }}
                  >
                    0{idx + 1}
                  </span>
                  <span
                    className="text-xl font-normal leading-snug transition-transform duration-200 group-hover:translate-x-1 md:text-[1.8rem]"
                    style={{
                      fontFamily: 'var(--font-display), Georgia, serif',
                      color: isDesktopActive ? 'var(--accent-primary-hover)' : 'var(--text-heading)',
                    }}
                  >
                    {area.title}
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-transform duration-200 group-hover:scale-105"
                  style={{
                    borderColor: isDesktopActive ? 'var(--color-terracotta)' : 'var(--border-strong)',
                    backgroundColor: isDesktopActive ? 'var(--color-terracotta)' : 'transparent',
                    color: isDesktopActive ? 'var(--button-primary-text)' : 'var(--text-heading)',
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M4 12L12 4M12 4H6M12 4V10"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </button>

              {/* Inline expansion for mobile & tablet */}
              <div className="relative z-10 lg:hidden">
                <AnimatePresence initial={false}>
                  {isMobileOpen && (
                    <motion.div
                      initial={prefersReduced ? false : { opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="pb-6"
                    >
                      <div className="relative mb-4 aspect-[16/10] w-full overflow-hidden rounded-xl">
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          sizes="92vw"
                          className="object-cover"
                        />
                      </div>
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                        {area.summary}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-4">
                        <Link
                          href={`/calisma-alanlari/${area.id}`}
                          className="inline-flex min-h-[40px] items-center text-sm font-semibold underline underline-offset-4"
                          style={{ color: 'var(--accent-primary-hover)' }}
                        >
                          Bu alanı detaylı incele
                        </Link>
                        <button
                          type="button"
                          onClick={() => openDrawer({ topic: area.title })}
                          className="inline-flex min-h-[40px] items-center rounded-md px-3.5 py-2 text-xs font-semibold"
                          style={{
                            backgroundColor: 'var(--surface-inverse)',
                            color: 'var(--text-on-dark)',
                          }}
                        >
                          Hızlı talep
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop sticky visual preview atelier plate */}
      <div className="hidden lg:sticky lg:top-28 lg:col-span-5 lg:block">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeArea.id}
            initial={prefersReduced ? false : { opacity: 0.2, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0.2, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden rounded-2xl border"
            style={{
              backgroundColor: 'var(--surface-inverse)',
              borderColor: 'var(--border-subtle)',
              boxShadow: 'var(--shadow-elevated)',
            }}
          >
            <motion.div
              initial={prefersReduced ? false : { scale: 1.07 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-[16/10] w-full overflow-hidden"
            >
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                sizes="38vw"
                className="object-cover"
              />
            </motion.div>
            <div className="dark-surface p-7" style={{ color: 'var(--text-on-dark)' }}>
              <h3
                className="text-2xl font-light leading-snug"
                style={{ color: 'var(--text-on-dark)' }}
              >
                {activeArea.title}
              </h3>
              <p
                className="mt-3 text-sm leading-relaxed"
                style={{ color: 'var(--text-on-dark-muted)' }}
              >
                {activeArea.summary}
              </p>
              <p className="mt-3 text-xs leading-relaxed" style={{ color: 'var(--color-gold)' }}>
                {activeArea.detail}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href={`/calisma-alanlari/${activeArea.id}`}
                  className="inline-flex min-h-[42px] items-center rounded-md px-4 py-2 text-xs font-semibold transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: 'var(--color-gold)',
                    color: 'var(--color-forest)',
                  }}
                >
                  Bu alanı detaylı incele
                </Link>
                <button
                  type="button"
                  onClick={() => openDrawer({ topic: activeArea.title })}
                  className="inline-flex min-h-[42px] items-center rounded-md border px-4 py-2 text-xs font-semibold transition-opacity hover:opacity-90"
                  style={{
                    borderColor: 'var(--border-on-dark-strong)',
                    color: 'var(--text-on-dark)',
                  }}
                >
                  Hızlı talep oluştur
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
