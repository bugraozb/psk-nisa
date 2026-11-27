import { defineField, defineType } from 'sanity';

export const siteSettingsType = defineType({
  name: 'siteSettings',
  title: 'Site Ayarları',
  type: 'document',
  fields: [
    defineField({
      name: 'whatsappNumber',
      title: 'WhatsApp Numarası',
      type: 'string',
      description: 'Örnek: +90 532 000 00 00 (Boş bırakılırsa butonlar iletişim formuna yönlenir.)',
    }),
    defineField({
      name: 'whatsappPrefill',
      title: 'WhatsApp Hazır Mesajı',
      type: 'string',
      initialValue:
        'Merhaba Nisa Hanım, yetişkin bireysel psikoterapi ilk değerlendirme seansı hakkında bilgi almak istiyorum.',
    }),
    defineField({
      name: 'contactEmail',
      title: 'İletişim E-posta Adresi',
      type: 'string',
      initialValue: 'iletisim@nisaaygun.com',
    }),
    defineField({
      name: 'officeDistrict',
      title: 'Ankara Ofis Semt / Adres Bilgisi',
      type: 'string',
      description: 'Örn. Çankaya, Ankara (Tam adres paylaşmak istemiyorsanız semt yazabilirsiniz.)',
    }),
    defineField({
      name: 'workingHours',
      title: 'Çalışma Saatleri',
      type: 'string',
      description: 'Örn. Hafta içi 09:30 – 19:00, Cumartesi randevu ile',
    }),
  ],
});
