import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { WORKING_AREAS } from '@/content/areas';
import { CalmReveal, TactileLinkButton } from '@/components/motion/MotionPrimitives';
import { PageBanner } from '@/components/layout/PageBanner';
import { getSiteSettings } from '@/sanity/queries';
import { buildWhatsAppHref } from '@/lib/whatsapp';
import { assetPath } from '@/lib/asset-path';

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
    <main id="icerik">
      <PageBanner
        italicNote="Bilişsel Davranışçı Terapi (BDT) — Yetişkin Bireysel Psikoterapi"
        title="Çalışma alanları"
        description="Görüşmeler yetişkin bireylere yöneliktir; Ankara Çankaya’da yüz yüze veya Türkiye genelinde online olarak yürütülür. İlk adım doğrudan ilk değerlendirme seansı ile planlanır."
      />

      <div className="editorial-container py-16 md:py-24">
        <div className="divide-y border-t" style={{ borderColor: 'var(--border-strong)' }}>
          {WORKING_AREAS.map((area) => (
            <section
              key={area.id}
              id={area.id}
              className="grid grid-cols-1 gap-4 py-10 lg:grid-cols-12"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div className="lg:col-span-5">
                <h2 className="text-2xl font-normal leading-snug md:text-3xl">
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

        <CalmReveal>
          <section
            className="mt-14 grid grid-cols-1 items-center gap-8 overflow-hidden rounded-2xl p-8 md:p-12 lg:grid-cols-12"
            style={{ backgroundColor: 'var(--surface-sage)' }}
          >
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-light md:text-3xl">
                Çankaya yüz yüze ve online görüşme
              </h2>
              <p
                className="prose-measure mt-3 text-base leading-relaxed"
                style={{ color: 'var(--text-primary)' }}
              >
                Yaşadığınız zorlanmanın tam olarak hangi başlığa girdiğinden emin olmanız gerekmez.
                İlk değerlendirme seansında ihtiyacınızı birlikte değerlendiriyoruz.
              </p>
              <div className="mt-7 flex flex-wrap gap-3.5">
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
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                <Image
                  src={assetPath('/images/editorial-sanctuary.jpg')}
                  alt="Gün ışığı alan sakin terapi odası"
                  fill
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  className="object-cover"
                />
              </div>
            </div>
          </section>
        </CalmReveal>
      </div>
    </main>
  );
}
