import { defineField, defineType } from 'sanity';

export const postType = defineType({
  name: 'post',
  title: 'Blog Yazısı',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Başlık',
      type: 'string',
      validation: (rule) => rule.required().min(5).error('Başlık zorunludur.'),
    }),
    defineField({
      name: 'slug',
      title: 'URL Kısa Adı (Slug)',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (rule) => rule.required().error('URL kısa adı zorunludur.'),
    }),
    defineField({
      name: 'excerpt',
      title: 'Kısa Özet',
      type: 'text',
      rows: 3,
      description: 'Yazı listesinde ve arama sonuçlarında görünen kısa özet.',
      validation: (rule) => rule.required().max(240),
    }),
    defineField({
      name: 'category',
      title: 'Kategori',
      type: 'reference',
      to: [{ type: 'category' }],
    }),
    defineField({
      name: 'publishedAt',
      title: 'Yayın Tarihi',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'coverImage',
      title: 'Kapak Görseli (Opsiyonel)',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternatif Metin (SEO ve Erişilebilirlik)',
          type: 'string',
          description: 'Görsel yüklendiğinde kısa ve açıklayıcı alt metin girin.',
          validation: (rule) =>
            rule.custom((alt, context) => {
              const parent = context.parent as { asset?: unknown } | undefined;
              if (parent?.asset && !alt) {
                return 'Kapak görseli eklendiğinde alternatif metin zorunludur.';
              }
              return true;
            }),
        }),
      ],
    }),
    defineField({
      name: 'body',
      title: 'Yazı İçeriği',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'Alt Başlık (H2)', value: 'h2' },
            { title: 'Alt Başlık (H3)', value: 'h3' },
            { title: 'Alıntı', value: 'blockquote' },
          ],
          lists: [
            { title: 'Madde İşaretli', value: 'bullet' },
            { title: 'Numaralı', value: 'number' },
          ],
        },
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'seoTitle',
      title: 'SEO Başlığı (Opsiyonel)',
      type: 'string',
      description: 'Boş bırakılırsa yazı başlığı kullanılır.',
    }),
    defineField({
      name: 'seoDescription',
      title: 'SEO Meta Açıklaması (Opsiyonel)',
      type: 'text',
      rows: 2,
      description: 'Boş bırakılırsa kısa özet kullanılır.',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'category.title',
      media: 'coverImage',
    },
  },
});
