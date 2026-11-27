import React from 'react';
import { HOME_CONTENT } from '@/content/home';
import { CalmReveal } from '@/components/motion/MotionPrimitives';

export function FirstSessionSection() {
  return (
    <section
      className="border-y py-16 md:py-24"
      style={{
        backgroundColor: 'var(--surface-subtle)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="editorial-container">
        <CalmReveal>
          <div className="max-w-2xl">
            <h2 className="text-3xl font-medium leading-tight md:text-4xl">
              {HOME_CONTENT.firstSession.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {HOME_CONTENT.firstSession.intro}
            </p>
          </div>

          <ol className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {HOME_CONTENT.firstSession.stages.map((stage) => (
              <li
                key={stage.label}
                className="border-t pt-6"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                <h3 className="text-xl font-medium">{stage.label}</h3>
                <p
                  className="mt-3 text-sm leading-relaxed md:text-base"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {stage.text}
                </p>
              </li>
            ))}
          </ol>
        </CalmReveal>
      </div>
    </section>
  );
}
