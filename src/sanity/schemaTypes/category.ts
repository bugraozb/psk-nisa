import { defineField, defineType } from 'sanity';

export const categoryType = defineType({
  name: 'category',
  title: 'Kategori',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Kategori Adı',
      type: 'string',
      validation: (rule) => rule.required().error('Kategori adı zorunludur.'),
    }),
    defineField({
      name: 'slug',
      title: 'URL Kısa Adı (Slug)',
      type: 'slug',
      options: { source: 'title', maxLength: 64 },
      validation: (rule) => rule.required().error('URL kısa adı zorunludur.'),
    }),
    defineField({
      name: 'description',
      title: 'Kısa Açıklama',
      type: 'text',
      rows: 2,
    }),
  ],
});
