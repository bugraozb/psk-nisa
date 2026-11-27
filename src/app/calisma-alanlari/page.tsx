import React from 'react';
import type { Metadata } from 'next';
import { WORKING_AREAS } from '@/content/areas';
import { TactileLinkButton } from '@/components/motion/MotionPrimitives';
import { getSiteSettings } from '@/sanity/queries';
import { buildWhatsAppHref } from '@/lib/whatsapp';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Çalışma Alanları',
  description:
    'Yetişkin bireysel psikoterapi çalışma alanları: kaygı, duygudurum, ilişkiler, sınırlar ve yaşam geçişleri. Ankara yüz yüze ve online seanslar.',
  alternates: { canonical: '/calisma-alanlari' },
};

export default async function WorkingAreasPage() {
  const settings = await getSiteSettings();
  const whatsapp = buildWhatsAppHref(settings.whatsappNumber, settings.whatsappPrefill);

  return (
    <main id="icerik" className="py-14 md:py-20">
      <div className="editorial-container">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-medium leading-tight md:text-5xl">
            Yetişkin bireysel psikoterapi çalışma alanları
          </h1>
          <p className="mt-5 text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Görüşmeler yetişkin bireylere yöneliktir; Ankara’da yüz yüze veya Türkiye genelinde
            online olarak yürütülür. İlk adım doğrudan ilk değerlendirme seansı ile planlanır.
          </p>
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
                <h2 className="text-2xl font-medium leading-snug md:text-3xl">{area.title}</h2>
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
