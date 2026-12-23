import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { WORKING_AREAS } from '@/content/areas';
import { getSiteSettings } from '@/sanity/queries';
import { buildBreadcrumbJsonLd, serializeJsonLd } from '@/lib/seo';
import { buildWhatsAppHref } from '@/lib/whatsapp';
import { assetPath } from '@/lib/asset-path';
import { CalmReveal, TactileLinkButton } from '@/components/motion/MotionPrimitives';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Online Yetişkin Psikoterapi | BDT Yönelimli Online Klinik Psikolog',
  description:
    'Türkiye geneli ve yurt dışından online yetişkin bireysel psikoterapi. Bilişsel Davranışçı Terapi (BDT) yönelimli, gizliliğe özen gösteren çevrim içi seanslar.',
  alternates: { canonical: '/online-psikoterapi' },
  openGraph: {
    title: 'Online Yetişkin Psikoterapi | BDT Yönelimli Klinik Psikolog',
    description:
      'Türkiye geneli ve yurt dışından BDT yönelimli online yetişkin bireysel psikoterapi seansları.',
    url: 'https://nisaaygun.com/online-psikoterapi',
  },
};

export default async function OnlineTherapyPage() {
  const settings = await getSiteSettings();
  const whatsapp = buildWhatsAppHref(settings.whatsappNumber, settings.whatsappPrefill);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Ana Sayfa', url: 'https://nisaaygun.com' },
    { name: 'Online Psikoterapi', url: 'https://nisaaygun.com/online-psikoterapi' },
  ]);

  return (
    <main id="icerik" className="py-14 md:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />

      <div className="editorial-container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <CalmReveal className="lg:col-span-7">
            <h1 className="text-4xl font-medium leading-tight md:text-5xl">
              Online yetişkin bireysel psikoterapi
            </h1>
            <p
              className="prose-measure mt-5 text-lg leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              Bulunduğunuz şehirden veya yurt dışından, yüz yüze terapi ile aynı etik çerçeve ve
              düzenli görüşme disipliniyle BDT yönelimli online psikoterapi seansları.
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <TactileLinkButton href="/iletisim" variant="primary">
                Online İlk Değerlendirme Talebi
              </TactileLinkButton>
              <TactileLinkButton
                href={whatsapp.href}
                external={whatsapp.isExternal}
                variant="gold"
              >
                WhatsApp&apos;tan Yazın
              </TactileLinkButton>
            </div>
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
                src={assetPath('/images/1.jpeg')}
                alt="Açık alanda sakinlik hissi veren ahşap sandalye"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </CalmReveal>
        </div>

        <section className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="prose-measure space-y-5 text-base leading-[1.8] lg:col-span-8">
            <h2 className="text-2xl font-medium md:text-3xl">Online terapi nasıl yürütülür?</h2>
            <p>
              Online görüşmeler güvenli görüntülü görüşme bağlantısı üzerinden, önceden belirlenen
              gün ve saatte gerçekleştirilir. Tıpkı yüz yüze seanslarda olduğu gibi görüşme kaydı
              alınmaz ve gizlilik ilkesi eksiksiz korunur.
            </p>
            <p>
              Seans sırasında yalnız olabileceğiniz sakin bir oda, kulaklık ve stabil bir internet
              bağlantısı verimli bir görüşme için yeterlidir.
            </p>

            <h2 className="pt-4 text-2xl font-medium md:text-3xl">
              Online seanslarda çalışılan konular
            </h2>
            <ul className="space-y-3 pt-2">
              {WORKING_AREAS.map((area) => (
                <li key={area.id}>
                  <Link
                    href={`/calisma-alanlari/${area.id}`}
                    className="font-medium underline underline-offset-4 hover:decoration-2"
                    style={{ color: 'var(--accent-primary-hover)' }}
                  >
                    {area.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:col-span-4">
            <div
              className="rounded-2xl border p-6"
              style={{
                backgroundColor: 'var(--surface-subtle)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <h2 className="text-xl font-medium">Ankara’da yüz yüze görüşme</h2>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Ankara’da yaşıyorsanız Çankaya’daki ofiste yüz yüze bireysel psikoterapi
                seçeneğini de tercih edebilirsiniz.
              </p>
              <div className="mt-5">
                <Link
                  href="/cankaya-bdt-terapisi"
                  className="text-sm font-semibold underline underline-offset-4 hover:decoration-2"
                  style={{ color: 'var(--accent-primary-hover)' }}
                >
                  Çankaya BDT terapisi detayları
                </Link>
              </div>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
