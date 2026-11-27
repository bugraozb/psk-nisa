import React from 'react';
import { FAQ_ITEMS } from '@/content/faq';
import { CalmReveal, TactileDisclosure } from '@/components/motion/MotionPrimitives';

export function FaqSection() {
  const disclosureItems = FAQ_ITEMS.map((item) => ({
    id: item.id,
    title: item.question,
    summary: item.answer,
  }));

  return (
    <section
      className="border-t py-16 md:py-24"
      style={{
        backgroundColor: 'var(--surface-subtle)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <CalmReveal className="lg:col-span-4">
            <h2 className="text-3xl font-medium leading-tight md:text-4xl">
              Sık sorulan sorular
            </h2>
            <p className="mt-4 text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Ankara Çankaya yüz yüze ve online yetişkin psikoterapi süreci hakkında en sık merak
              edilen başlıklar.
            </p>
          </CalmReveal>

          <CalmReveal delay={0.08} className="lg:col-span-8">
            <TactileDisclosure items={disclosureItems} />
          </CalmReveal>
        </div>
      </div>
    </section>
  );
}
