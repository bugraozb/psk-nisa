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
      initialValue: '+90 543 951 42 13',
      description: 'Örnek: +90 543 951 42 13 (Boş bırakılırsa butonlar iletişim formuna yönlenir.)',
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
      initialValue: 'Çankaya',
      description: 'Örn. Çankaya, Ankara (Tam adres paylaşmak istemiyorsanız semt yazabilirsiniz.)',
    }),
    defineField({
      name: 'workingHours',
      title: 'Çalışma Saatleri',
      type: 'string',
      description: 'Örn. Hafta içi 09:30 – 19:00, Cumartesi randevu ile',
    }),
    defineField({
      name: 'instagramUrl',
      title: 'Instagram Profil Adresi',
      type: 'url',
      initialValue: 'https://www.instagram.com/kln.psk.nisanuraygun/',
      description: 'Örn. https://www.instagram.com/kln.psk.nisanuraygun/',
    }),
    defineField({
      name: 'linkedinUrl',
      title: 'LinkedIn Profil Adresi',
      type: 'url',
      initialValue: 'https://www.linkedin.com/in/nisaaygun/',
      description: 'Örn. https://www.linkedin.com/in/nisaaygun/',
    }),
  ],
});
