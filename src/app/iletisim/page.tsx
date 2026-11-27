import React from 'react';
import Image from 'next/image';
import type { Metadata } from 'next';
import { getSiteSettings } from '@/sanity/queries';
import { buildWhatsAppHref } from '@/lib/whatsapp';
import { ContactForm } from '@/components/contact/ContactForm';
import { CalmReveal, TactileLinkButton } from '@/components/motion/MotionPrimitives';
import { SocialLinks } from '@/components/layout/SocialLinks';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Ankara Çankaya & Online Psikoterapi İletişim ve Randevu',
  description:
    'Ankara Çankaya yüz yüze veya Türkiye geneli online yetişkin bireysel psikoterapi ilk değerlendirme seansı için WhatsApp ve iletişim formu.',
  alternates: { canonical: '/iletisim' },
  openGraph: {
    title: 'Ankara Çankaya & Online Psikoterapi İletişim ve Randevu',
    description: 'Ankara Çankaya yüz yüze ve online psikoterapi için WhatsApp veya iletişim formu.',
    url: 'https://nisaaygun.com/iletisim',
  },
};

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const whatsapp = buildWhatsAppHref(settings.whatsappNumber, settings.whatsappPrefill);

  return (
    <main id="icerik" className="py-14 md:py-20">
      <div className="editorial-container">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-medium leading-tight md:text-5xl">İletişim</h1>
          <p className="mt-4 text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Ankara’da yüz yüze veya online ilk değerlendirme seansı planlamak için WhatsApp’tan
            yazabilir ya da iletişim formunu kullanabilirsiniz.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <CalmReveal className="space-y-6 lg:col-span-5">
            <div
              className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border"
              style={{
                borderColor: 'var(--border-subtle)',
                boxShadow: 'var(--shadow-subtle)',
              }}
            >
              <Image
                src="/images/4.jpeg"
                alt="Masa saatinin üzerinden geçen prizma ışığı"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>

            <div
              className="rounded-2xl border p-7"
              style={{
                backgroundColor: 'var(--color-parchment)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <h2 className="text-2xl font-medium">WhatsApp ile hızlı iletişim</h2>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Uygun gün ve saatler hakkında doğrudan mesaj göndermek isterseniz WhatsApp hattını
                kullanabilirsiniz.
              </p>
              <div className="mt-5">
                {whatsapp.isExternal ? (
                  <TactileLinkButton href={whatsapp.href} external variant="primary">
                    WhatsApp&apos;tan Yazın
                  </TactileLinkButton>
                ) : (
                  <p
                    className="rounded-md border px-4 py-3 text-sm"
                    style={{
                      backgroundColor: 'var(--surface-card)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    [WhatsApp numarası /studio Site Ayarları üzerinden eklendiğinde doğrudan
                    sohbet butonu burada aktif olacaktır.]
                  </p>
                )}
              </div>
            </div>

            <div
              className="space-y-4 rounded-2xl border p-7 text-sm"
              style={{
                backgroundColor: 'var(--surface-card)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div>
                <p className="font-semibold" style={{ color: 'var(--text-heading)' }}>
                  Görüşme biçimi ve konum
                </p>
                <p className="mt-1" style={{ color: 'var(--text-secondary)' }}>
                  {settings.cityLabel}
                </p>
              </div>
              <div>
                <p className="font-semibold" style={{ color: 'var(--text-heading)' }}>
                  E-posta
                </p>
                <p className="mt-1">
                  <a
                    href={`mailto:${settings.contactEmail}`}
                    className="underline underline-offset-4"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    {settings.contactEmail}
                  </a>
                </p>
              </div>
              {settings.workingHours && (
                <div>
                  <p className="font-semibold" style={{ color: 'var(--text-heading)' }}>
                    Çalışma saatleri
                  </p>
                  <p className="mt-1" style={{ color: 'var(--text-secondary)' }}>
                    {settings.workingHours}
                  </p>
                </div>
              )}
              <div className="border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
                <p className="font-semibold" style={{ color: 'var(--text-heading)' }}>
                  Sosyal medya
                </p>
                <div className="mt-2.5">
                  <SocialLinks
                    instagramUrl={settings.instagramUrl}
                    linkedinUrl={settings.linkedinUrl}
                    tone="light"
                  />
                </div>
              </div>
            </div>
          </CalmReveal>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </main>
  );
}
