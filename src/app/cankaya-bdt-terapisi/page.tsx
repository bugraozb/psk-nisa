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
  title: 'Ankara Çankaya Bilişsel Davranışçı Terapi (BDT) | Yetişkin Psikoterapi',
  description:
    'Ankara Çankaya’da yüz yüze Bilişsel Davranışçı Terapi (BDT) yönelimli yetişkin bireysel psikoterapi. Hacettepe Üniversitesi Klinik Psikoloji mezunu Nisanur Aygün.',
  alternates: { canonical: '/cankaya-bdt-terapisi' },
  openGraph: {
    title: 'Ankara Çankaya Bilişsel Davranışçı Terapi (BDT)',
    description:
      'Çankaya, Ankara yüz yüze BDT yönelimli yetişkin bireysel psikoterapi. İlk değerlendirme seansı için iletişime geçin.',
    url: 'https://nisaaygun.com/cankaya-bdt-terapisi',
  },
};

export default async function CankayaBdtPage() {
  const settings = await getSiteSettings();
  const whatsapp = buildWhatsAppHref(settings.whatsappNumber, settings.whatsappPrefill);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Ana Sayfa', url: 'https://nisaaygun.com' },
    { name: 'Çankaya BDT Terapisi', url: 'https://nisaaygun.com/cankaya-bdt-terapisi' },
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
              Ankara Çankaya’da Bilişsel Davranışçı Terapi (BDT)
            </h1>
            <p
              className="prose-measure mt-5 text-lg leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              Çankaya’daki ofiste yetişkin bireylerle yüz yüze, yapılandırılmış ve iş birliğine
              dayalı Bilişsel Davranışçı Terapi (BDT) görüşmeleri yürütülmektedir.
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <TactileLinkButton href="/iletisim" variant="primary">
                İlk Değerlendirme Talebi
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
                src={assetPath('/images/3.jpeg')}
                alt="Sıcak gün batımı pencere ışığı"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </CalmReveal>
        </div>

        <section className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="prose-measure space-y-5 text-base leading-[1.8] lg:col-span-8">
            <h2 className="text-2xl font-medium md:text-3xl">BDT sürecinde neler hedeflenir?</h2>
            <p>
              Bilişsel Davranışçı Terapi (BDT), güncel zorlanmaların arkasındaki düşünce kalıpları,
              duygusal tepkiler ve davranış döngülerini birlikte anlamaya odaklanan bilimsel temelli
              bir psikoterapi yaklaşımıdır.
            </p>
            <p>
              Hacettepe Üniversitesi Klinik Psikoloji yüksek lisans eğitimi ve Doç. Dr. Zeynep Tüzün
              Gün süpervizyonu eşliğinde edinilen klinik deneyim doğrultusunda, her danışanın kendi
              hedeflerine ve temposuna uygun bir çerçeve oluşturulur.
            </p>

            <h2 className="pt-4 text-2xl font-medium md:text-3xl">
              Çankaya yüz yüze görüşmelerde çalışılan başlıca alanlar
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
              <h2 className="text-xl font-medium">Online devam etme esnekliği</h2>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Ankara dışında yaşıyorsanız veya seyahat dönemlerinizde süreci aksatmamak
                istiyorsanız online psikoterapi seçeneğini de değerlendirebilirsiniz.
              </p>
              <div className="mt-5">
                <Link
                  href="/online-psikoterapi"
                  className="text-sm font-semibold underline underline-offset-4 hover:decoration-2"
                  style={{ color: 'var(--accent-primary-hover)' }}
                >
                  Online psikoterapi hakkında bilgi alın
                </Link>
              </div>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
