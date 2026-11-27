import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'KVKK ve Gizlilik Aydınlatma Metni',
  description: 'nisaaygun.com kişisel verilerin korunması ve gizlilik bilgilendirme metni.',
  alternates: { canonical: '/gizlilik-ve-kvkk' },
};

export default function KvkkPage() {
  return (
    <main id="icerik" className="py-14 md:py-20">
      <div className="editorial-container">
        <div className="prose-measure">
          <h1 className="text-3xl font-medium leading-tight md:text-4xl">
            KVKK ve Gizlilik Aydınlatma Metni
          </h1>

          <p
            className="mt-6 rounded-lg border p-4 text-sm leading-relaxed"
            style={{
              backgroundColor: 'var(--surface-card)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            [HUKUKİ METİN YER TUTUCUSU — Yayına almadan önce 6698 sayılı KVKK kapsamında nihai
            aydınlatma metni ile güncellenmesi önerilir.]
          </p>

          <section className="mt-8 space-y-4 text-base leading-relaxed" style={{ color: 'var(--text-primary)' }}>
            <h2 className="text-2xl font-medium">1. Veri sorumlusu</h2>
            <p>
              Bu web sitesi (nisaaygun.com) üzerinden paylaşılan iletişim bilgileri, yalnızca ilk
              değerlendirme seansı talebinize yanıt verebilmek amacıyla işlenmektedir.
            </p>

            <h2 className="pt-4 text-2xl font-medium">2. İşlenen veriler ve kapsam</h2>
            <p>
              İletişim formu aracılığıyla yalnızca ad-soyad, iletişim bilgisi (e-posta veya
              telefon), görüşme tercihi ve ilettiğiniz kısa mesaj işlenir. Lütfen form üzerinden
              özel nitelikli hassas sağlık verilerinizi paylaşmayınız.
            </p>

            <h2 className="pt-4 text-2xl font-medium">3. Başvuru haklarınız</h2>
            <p>
              KVKK’nın 11. maddesi kapsamındaki talepleriniz için iletişim sayfamızda yer alan
              e-posta adresimiz üzerinden bizimle iletişime geçebilirsiniz.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
