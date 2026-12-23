'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CalmReveal } from '@/components/motion/MotionPrimitives';
import { useContactDrawer } from '@/components/contact/ContactDrawerContext';

interface ThoughtPerspective {
  id: string;
  label: string;
  thought: string;
  automaticPattern: string;
  emotionalWeight: string;
  bdtPerspective: string;
  topicForDrawer: string;
}

const PERSPECTIVES: ThoughtPerspective[] = [
  {
    id: 'belirsizlik',
    label: 'Kaygı ve belirsizlik',
    thought: '“Ya kontrolü kaybedersem ve her şey ters giderse?”',
    automaticPattern:
      'Zihin belirsizliği doğrudan tehlike gibi yorumlar; en kötü senaryoyu kesin bir gelecek olarak kurar.',
    emotionalWeight:
      'Bedende sürekli tetikte olma hâli, çarpıntı, zihinsel yorgunluk ve belirsiz ortamlardan kaçınma döngüsü.',
    bdtPerspective:
      '“Belirsiz olması kötü bir şey olacağı anlamına gelmez. Olasılıkları gerçekçi biçimde değerlendirebilir ve adım adım ilerleyebilirim.”',
    topicForDrawer: 'Kaygı ve belirsizlik',
  },
  {
    id: 'sinirlar',
    label: 'İlişkiler ve sınırlar',
    thought: '“Hayır dersem karşımdakini kırarım, benden uzaklaşır.”',
    automaticPattern:
      'Başkalarının duygusal tepkilerini tamamen kendi sorumluluğu gibi üstlenme ve onay kaybını felaketleştirme.',
    emotionalWeight:
      'Kendi ihtiyaçlarını sürekli erteleme, biriken sessiz kırgınlık, suçluluk ve ilişkilerde tükenmişlik hissi.',
    bdtPerspective:
      '“Kendi sınırımı sakin ve açık bir dille paylaşmak bencillik değil; sağlıklı ve sürdürülebilir bir ilişkinin zeminidir.”',
    topicForDrawer: 'İlişkiler ve sınır koyma',
  },
  {
    id: 'mukemmeliyetcilik',
    label: 'Öz-eleştiri ve baskı',
    thought: '“Kusursuz yapamıyorsam hiç yeterince iyi değilim.”',
    automaticPattern:
      'Ya hep ya hiç düşünce kalıbı; küçük bir aksaklığı tüm kişisel değerin ölçütü hâline getirme.',
    emotionalWeight:
      'Başlamakta zorlanma, erteleme döngüsü, sert iç eleştirmen ve başarıya rağmen süren yetersizlik hissi.',
    bdtPerspective:
      '“Hata yapabilmek öğrenmenin ve insan olmanın parçasıdır. Değerim kusursuz bir performansa bağlı değildir.”',
    topicForDrawer: 'Öz-değer ve mükemmeliyetçilik',
  },
];

export function BdtPerspectiveSection() {
  const [selectedId, setSelectedId] = useState<string>(PERSPECTIVES[0].id);
  const prefersReduced = useReducedMotion();
  const { openDrawer } = useContactDrawer();

  const current = PERSPECTIVES.find((p) => p.id === selectedId) ?? PERSPECTIVES[0];

  return (
    <section
      className="dark-surface paper-grain relative overflow-hidden py-20 md:py-28"
      style={{
        backgroundColor: 'var(--surface-inverse-deep)',
        color: 'var(--text-on-dark)',
      }}
    >
      <div className="editorial-container relative z-10">
        <CalmReveal className="max-w-3xl">
          <p
            className="text-base italic md:text-lg"
            style={{
              fontFamily: 'var(--font-display), Georgia, serif',
              color: 'var(--color-gold)',
            }}
          >
            Bilişsel Davranışçı Terapiyi Yakından Tanıyın
          </p>
          <h2
            className="mt-2.5 text-3xl font-light leading-[1.08] sm:text-4xl lg:text-[3.25rem]"
            style={{ color: 'var(--text-on-dark)' }}
          >
            Bir düşünceye farklı bir yerden bakmak
          </h2>
          <p
            className="prose-measure mt-4 text-base leading-relaxed"
            style={{ color: 'var(--text-on-dark-muted)' }}
          >
            Aşağıdaki tanıdık iç seslerden birini seçin; BDT seanslarında bir düşüncenin yarattığı
            yükün nasıl incelendiğini ve birlikte nasıl yeni bir çerçeve kurulduğunu görün.
          </p>
        </CalmReveal>

        <div
          role="tablist"
          aria-label="BDT düşünce örnekleri"
          className="mt-9 flex flex-wrap gap-2.5"
        >
          {PERSPECTIVES.map((item) => {
            const isActive = item.id === current.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedId(item.id)}
                className="relative min-h-[44px] rounded-md border px-5 py-2.5 text-sm font-medium transition-colors"
                style={{
                  borderColor: isActive ? 'var(--color-gold)' : 'var(--border-on-dark)',
                  color: isActive ? 'var(--color-forest)' : 'var(--text-on-dark)',
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId={prefersReduced ? undefined : 'bdt-thought-tab'}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 -z-10 rounded-[5px]"
                    style={{ backgroundColor: 'var(--color-gold)' }}
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </div>

        <motion.div
          key={current.id}
          initial={prefersReduced ? false : { opacity: 0.25, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 rounded-2xl border p-7 md:p-10"
          style={{
            backgroundColor: 'var(--surface-dark-glass)',
            borderColor: 'var(--border-on-dark-strong)',
          }}
        >
          <p
            className="text-2xl font-light italic leading-snug sm:text-3xl md:text-[2.25rem]"
            style={{
              fontFamily: 'var(--font-display), Georgia, serif',
              color: 'var(--text-on-dark)',
            }}
          >
            {current.thought}
          </p>

          <div
            className="mt-8 grid grid-cols-1 gap-6 border-t pt-8 md:grid-cols-3 md:gap-8"
            style={{ borderColor: 'var(--border-on-dark)' }}
          >
            <div>
              <p className="text-xs font-semibold" style={{ color: 'var(--color-gold)' }}>
                01 / Otomatik düşünce döngüsü
              </p>
              <p
                className="mt-2.5 text-sm leading-[1.75] md:text-base"
                style={{ color: 'var(--text-on-dark-muted)' }}
              >
                {current.automaticPattern}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold" style={{ color: 'var(--color-gold)' }}>
                02 / Duygu ve bedendeki yük
              </p>
              <p
                className="mt-2.5 text-sm leading-[1.75] md:text-base"
                style={{ color: 'var(--text-on-dark-muted)' }}
              >
                {current.emotionalWeight}
              </p>
            </div>

            <div
              className="rounded-xl p-5"
              style={{
                backgroundColor: 'var(--surface-sage)',
                color: 'var(--color-forest)',
              }}
            >
              <p
                className="text-xs font-semibold"
                style={{ color: 'var(--accent-primary-hover)' }}
              >
                03 / BDT’de birlikte bakılan yeni çerçeve
              </p>
              <p
                className="mt-2.5 text-sm leading-[1.75] md:text-base"
                style={{ color: 'var(--color-ink-deep)' }}
              >
                {current.bdtPerspective}
              </p>
            </div>
          </div>

          <div
            className="mt-8 flex flex-col justify-between gap-4 border-t pt-6 sm:flex-row sm:items-center"
            style={{ borderColor: 'var(--border-on-dark)' }}
          >
            <p
              className="max-w-xl text-xs leading-relaxed"
              style={{ color: 'var(--text-on-dark-muted)' }}
            >
              Bu örnekler tanı veya tedavi önerisi değildir; BDT seanslarında düşüncelerle nasıl
              çalışıldığını göstermek amacıyla paylaşılmıştır.
            </p>
            <button
              type="button"
              onClick={() => openDrawer({ topic: current.topicForDrawer })}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-md px-5 py-2.5 text-xs font-semibold transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.97]"
              style={{
                backgroundColor: 'var(--color-gold)',
                color: 'var(--color-forest)',
              }}
            >
              Bu konuda ilk seans talebi
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
