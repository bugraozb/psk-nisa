import React from 'react';
import { CalmReveal } from '@/components/motion/MotionPrimitives';
import { LiquidAuraCanvas } from '@/components/webgl/LiquidAuraCanvas';

interface PageBannerProps {
  italicNote: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}

export function PageBanner({ italicNote, title, description, children }: PageBannerProps) {
  return (
    <section
      className="dark-surface paper-grain relative overflow-hidden border-b py-14 md:py-20"
      style={{
        backgroundColor: 'var(--surface-inverse-deep)',
        color: 'var(--text-on-dark)',
        borderColor: 'var(--border-on-dark)',
      }}
    >
      <LiquidAuraCanvas variant="closing" />
      <div className="editorial-container relative z-10">
        <CalmReveal y={14} className="max-w-3xl">
          <p
            className="text-base italic md:text-lg"
            style={{
              fontFamily: 'var(--font-display), Georgia, serif',
              color: 'var(--color-gold)',
            }}
          >
            {italicNote}
          </p>
          <h1
            className="mt-3 text-4xl font-light leading-[1.06] sm:text-5xl lg:text-[3.5rem]"
            style={{ color: 'var(--text-on-dark)' }}
          >
            {title}
          </h1>
          <p
            className="prose-measure mt-5 text-base leading-relaxed sm:text-lg"
            style={{ color: 'var(--text-on-dark-muted)' }}
          >
            {description}
          </p>
          {children && <div className="mt-7">{children}</div>}
        </CalmReveal>
      </div>
    </section>
  );
}
