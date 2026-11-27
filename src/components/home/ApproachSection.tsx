import React from 'react';
import Link from 'next/link';
import { HOME_CONTENT } from '@/content/home';
import { CalmReveal } from '@/components/motion/MotionPrimitives';

export function ApproachSection() {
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
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <h2 className="text-3xl font-medium leading-tight md:text-4xl">
                {HOME_CONTENT.approach.heading}
              </h2>
              <p className="mt-5 text-base leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                {HOME_CONTENT.approach.lead}
              </p>
              <p
                className="mt-4 rounded-lg border p-4 text-sm leading-relaxed"
                style={{
                  backgroundColor: 'var(--surface-card)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)',
                }}
              >
                {HOME_CONTENT.approach.placeholderNote}
              </p>
              <div className="mt-6">
                <Link
                  href="/hakkimda"
                  className="inline-flex min-h-[44px] items-center text-sm font-semibold underline underline-offset-4 transition-opacity hover:opacity-75"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  Hakkımda sayfasını inceleyin
                </Link>
              </div>
            </div>

            <div className="space-y-8 lg:col-span-7 lg:pl-6">
              {HOME_CONTENT.approach.highlights.map((item) => (
                <div
                  key={item.title}
                  className="border-t pt-6 first:border-t-0 first:pt-0"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <h3 className="text-xl font-medium">{item.title}</h3>
                  <p
                    className="prose-measure mt-2 text-base leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </CalmReveal>
      </div>
    </section>
  );
}
