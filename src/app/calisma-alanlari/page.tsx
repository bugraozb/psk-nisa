import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { WORKING_AREAS } from '@/content/areas';
import { CalmReveal, TactileLinkButton } from '@/components/motion/MotionPrimitives';
import { getSiteSettings } from '@/sanity/queries';
import { buildWhatsAppHref } from '@/lib/whatsapp';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Çankaya & Online Yetişkin Psikoterapi Çalışma Alanları',
  description:
    'Ankara Çankaya yüz yüze ve online BDT yönelimli yetişkin psikoterapi çalışma alanları: kaygı, panik, depresyon, tükenmişlik, ilişkiler ve sınırlar.',
  alternates: { canonical: '/calisma-alanlari' },
  openGraph: {
    title: 'Çankaya & Online Yetişkin Psikoterapi Çalışma Alanları',
    description:
      'Ankara yüz yüze ve online BDT yönelimli yetişkin bireysel psikoterapi çalışma alanları.',
    url: 'https://nisaaygun.com/calisma-alanlari',
  },
};

export default async function WorkingAreasPage() {
  const settings = await getSiteSettings();
  const whatsapp = buildWhatsAppHref(settings.whatsappNumber, settings.whatsappPrefill);

  return (
    <main id="icerik" className="py-14 md:py-20">
      <div className="editorial-container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <CalmReveal className="lg:col-span-7">
            <h1 className="text-4xl font-medium leading-tight md:text-5xl">
              Yetişkin bireysel psikoterapi çalışma alanları
            </h1>
            <p className="mt-5 text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Görüşmeler yetişkin bireylere yöneliktir; Ankara’da yüz yüze veya Türkiye genelinde
              online olarak yürütülür. İlk adım doğrudan ilk değerlendirme seansı ile planlanır.
            </p>
          </CalmReveal>
          <CalmReveal delay={0.08} className="lg:col-span-5">
            <div
              className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border"
              style={{
                borderColor: 'var(--border-subtle)',
                boxShadow: 'var(--shadow-subtle)',
              }}
            >
              <Image
                src="/images/2.jpeg"
                alt="Gölge ve gün ışığıyla ikiye bölünmüş çiçek desenli cam pencere"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </CalmReveal>
        </div>

        <div className="mt-14 divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
          {WORKING_AREAS.map((area) => (
            <section
              key={area.id}
              id={area.id}
              className="grid grid-cols-1 gap-4 py-9 lg:grid-cols-12"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div className="lg:col-span-5">
                <h2 className="text-2xl font-medium leading-snug md:text-3xl">
                  <Link
                    href={`/calisma-alanlari/${area.id}`}
                    className="hover:underline underline-offset-4"
                    style={{ color: 'var(--text-heading)' }}
                  >
                    {area.title}
                  </Link>
                </h2>
              </div>
              <div className="lg:col-span-7">
                <p
                  className="prose-measure text-base leading-relaxed"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {area.summary}
                </p>
                <p className="prose-measure mt-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {area.detail}
                </p>
                <div className="mt-4">
                  <Link
                    href={`/calisma-alanlari/${area.id}`}
                    className="inline-flex min-h-[40px] items-center text-sm font-semibold underline underline-offset-4 hover:decoration-2"
                    style={{ color: 'var(--accent-primary-hover)' }}
                  >
                    Detaylı incele
                  </Link>
                </div>
              </div>
            </section>
          ))}
        </div>

        <section
          className="mt-14 rounded-2xl border p-8 md:p-10"
          style={{
            backgroundColor: 'var(--surface-subtle)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <h2 className="text-2xl font-medium md:text-3xl">Ankara yüz yüze ve online görüşme</h2>
          <p
            className="prose-measure mt-3 text-base leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            Yaşadığınız zorlanmanın tam olarak hangi başlığa girdiğinden emin olmanız gerekmez.
            İlk değerlendirme seansında ihtiyacınızı birlikte değerlendiriyoruz.
          </p>
          <div className="mt-6 flex flex-wrap gap-3.5">
            <TactileLinkButton href="/iletisim" variant="primary">
              İletişim Formuna Git
            </TactileLinkButton>
            <TactileLinkButton
              href={whatsapp.href}
              external={whatsapp.isExternal}
              variant="secondary"
            >
              WhatsApp&apos;tan Yazın
            </TactileLinkButton>
          </div>
        </section>
      </div>
    </main>
  );
}
