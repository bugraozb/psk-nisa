'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'motion/react';
import { HOME_CONTENT } from '@/content/home';
import { HeroOrganicFrame } from '@/components/svg/OrganicShapes';
import { LiquidAuraCanvas } from '@/components/webgl/LiquidAuraCanvas';
import {
  CalmReveal,
  MaskedHeadline,
  TactileLinkButton,
} from '@/components/motion/MotionPrimitives';
import { useContactDrawer } from '@/components/contact/ContactDrawerContext';
import { buildWhatsAppHref } from '@/lib/whatsapp';
import { assetPath } from '@/lib/asset-path';
import { trackEvent } from '@/lib/analytics';
import type { SiteSettings } from '@/sanity/queries';

export function HeroSection({ settings }: { settings: SiteSettings }) {
  const { openDrawer } = useContactDrawer();
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [sheen, setSheen] = useState({ x: 50, y: 35, active: false });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '-8%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);

  // 3D pointer-tilt spring for the arch portrait frame
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const rotateX = useSpring(rawTiltX, { stiffness: 160, damping: 20 });
  const rotateY = useSpring(rawTiltY, { stiffness: 160, damping: 20 });

  function handleCardMove(e: React.MouseEvent<HTMLDivElement>) {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawTiltY.set((px - 0.5) * 11);
    rawTiltX.set((0.5 - py) * 9);
    setSheen({ x: Math.round(px * 100), y: Math.round(py * 100), active: true });
  }

  function handleCardLeave() {
    rawTiltX.set(0);
    rawTiltY.set(0);
    setSheen((prev) => ({ ...prev, active: false }));
  }

  const whatsapp = buildWhatsAppHref(settings.whatsappNumber, settings.whatsappPrefill);

  return (
    <section
      ref={sectionRef}
      className="dark-surface paper-grain relative flex min-h-[86svh] items-center overflow-hidden pb-12 pt-10 md:pb-16 md:pt-14 lg:min-h-[88svh] lg:pb-18 lg:pt-16"
      style={{
        backgroundColor: 'var(--surface-inverse-deep)',
        color: 'var(--text-on-dark)',
      }}
    >
      {/* Real Three.js GLSL botanical silk-light & golden bokeh WebGL stage */}
      <LiquidAuraCanvas variant="hero" />

      <div className="editorial-container relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,0.82fr)] lg:gap-16">
          <motion.div style={prefersReduced ? undefined : { y: textY }} className="min-w-0">
            <p
              className="text-base italic tracking-wide md:text-lg"
              style={{
                fontFamily: 'var(--font-display), Georgia, serif',
                color: 'var(--color-gold)',
              }}
            >
              Çankaya, Ankara &amp; Online — Bilişsel Davranışçı Terapi
            </p>

            <MaskedHeadline
              lines={['Kendi hızınızda,', 'güvenli bir terapi alanı.']}
              className="mt-4 text-[2.75rem] font-light leading-[1.03] sm:text-[3.4rem] lg:text-[4.85rem]"
              style={{ color: 'var(--text-on-dark)' }}
            />

            <p
              className="mt-6 max-w-xl text-base leading-relaxed sm:text-lg md:text-[1.125rem]"
              style={{ color: 'var(--text-on-dark-muted)' }}
            >
              {HOME_CONTENT.hero.sentence}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => openDrawer({ preference: 'ankara' })}
                className="inline-flex min-h-[48px] items-center justify-center rounded-md px-6 py-3 text-sm font-semibold tracking-tight transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.97]"
                style={{
                  backgroundColor: 'var(--color-gold)',
                  color: 'var(--color-forest)',
                }}
              >
                {HOME_CONTENT.hero.primaryCta}
              </button>

              <TactileLinkButton
                href={whatsapp.href}
                external={whatsapp.isExternal}
                variant="on-dark-outline"
                onClick={() => trackEvent('whatsapp_click', { source: 'hero' })}
              >
                {HOME_CONTENT.hero.secondaryCta}
              </TactileLinkButton>
            </div>
          </motion.div>

          <motion.div
            style={prefersReduced ? undefined : { y: portraitY }}
            className="relative mx-auto w-full max-w-[330px] sm:max-w-[360px] lg:max-w-[400px]"
          >
            <CalmReveal delay={0.1} y={18}>
              <div style={{ perspective: '1100px' }}>
                <motion.div
                  ref={cardRef}
                  onMouseMove={handleCardMove}
                  onMouseLeave={handleCardLeave}
                  style={
                    prefersReduced
                      ? undefined
                      : {
                          rotateX,
                          rotateY,
                          transformStyle: 'preserve-3d',
                        }
                  }
                  className="relative will-change-transform"
                >
                  <HeroOrganicFrame className="pointer-events-none absolute -inset-3.5 h-[calc(100%+1.75rem)] w-[calc(100%+1.75rem)]" />
                  <div
                    className="arch-frame relative aspect-[4/4.85] w-full overflow-hidden border"
                    style={{
                      borderColor: 'var(--border-on-dark-strong)',
                      boxShadow: 'var(--shadow-portrait-dark)',
                      backgroundColor: 'var(--surface-inverse-deep)',
                    }}
                  >
                    <Image
                      src={assetPath('/images/portre.jpeg')}
                      alt="Klinik Psikolog Nisanur Aygün portre fotoğrafı"
                      fill
                      priority
                      sizes="(max-width: 640px) 84vw, (max-width: 1024px) 360px, 400px"
                      className="object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                      style={{
                        opacity: sheen.active ? 0.55 : 0,
                        background: `radial-gradient(circle at ${sheen.x}% ${sheen.y}%, var(--pointer-aura) 0%, transparent 58%)`,
                      }}
                    />
                  </div>
                </motion.div>
              </div>
            </CalmReveal>
          </motion.div>
        </div>

        <div
          className="mt-12 flex flex-col justify-between gap-6 border-t pt-6 sm:flex-row sm:items-end lg:mt-16"
          style={{ borderColor: 'var(--border-on-dark)' }}
        >
          <dl className="grid flex-1 grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-8">
            <div>
              <dt className="text-xs font-medium" style={{ color: 'var(--color-gold)' }}>
                Akademik Temel
              </dt>
              <dd className="mt-1 text-sm" style={{ color: 'var(--text-on-dark)' }}>
                Hacettepe Üniversitesi Klinik Psikoloji
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium" style={{ color: 'var(--color-gold)' }}>
                Terapi Ekolü
              </dt>
              <dd className="mt-1 text-sm" style={{ color: 'var(--text-on-dark)' }}>
                Bilişsel Davranışçı Terapi (BDT)
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium" style={{ color: 'var(--color-gold)' }}>
                Mesleki Üyelik
              </dt>
              <dd className="mt-1 text-sm" style={{ color: 'var(--text-on-dark)' }}>
                Türk Psikologlar Derneği Üyesi
              </dd>
            </div>
          </dl>

          <div
            aria-hidden="true"
            className="hidden items-center gap-3 text-xs lg:flex"
            style={{ color: 'var(--text-on-dark-muted)' }}
          >
            <span>Keşfedin</span>
            <span
              className="relative block h-8 w-px overflow-hidden"
              style={{ backgroundColor: 'var(--border-on-dark)' }}
            >
              <span
                className="scroll-cue-line absolute left-0 top-0 h-4 w-px"
                style={{ backgroundColor: 'var(--color-gold)' }}
              />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
