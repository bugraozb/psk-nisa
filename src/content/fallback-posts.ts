import type { PortableTextBlock } from '@/lib/reading-time';

export interface BlogCategory {
  title: string;
  slug: string;
  description?: string;
}

export interface BlogPostSummary {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  category?: BlogCategory | null;
  coverImageUrl?: string | null;
  coverImageAlt?: string | null;
  readingTimeMinutes: number;
  isPlaceholder?: boolean;
}

export interface BlogPostDetail extends BlogPostSummary {
  body: PortableTextBlock[];
  seoTitle?: string | null;
  seoDescription?: string | null;
}

export const FALLBACK_CATEGORIES: BlogCategory[] = [
  {
    title: 'Psikoterapi Süreci',
    slug: 'psikoterapi-sureci',
    description: 'İlk değerlendirme seansı, terapi çerçevesi ve süreç hakkında notlar.',
  },
  {
    title: 'Kaygı ve Duygu Düzenleme',
    slug: 'kaygi-ve-duygu-duzenleme',
    description: 'Kaygı, stres ve günlük yaşamda duygusal denge üzerine yazılar.',
  },
  {
    title: 'İlişkiler ve Sınırlar',
    slug: 'iliskiler-ve-sinirlar',
    description: 'Yetişkin ilişkileri, bağlanma ve sağlıklı sınır koyma pratikleri.',
  },
];

export const FALLBACK_POSTS: BlogPostDetail[] = [
  {
    slug: 'terapiye-baslarken-ilk-degerlendirme-seansi',
    title: 'Terapiye Başlarken: İlk Değerlendirme Seansında Sizi Ne Bekler?',
    excerpt:
      '[ÖRNEK YAZI] İlk kez psikoterapiye başvuracak yetişkinler için değerlendirme seansının nasıl işlediğini ve sürece nasıl başlandığını sade bir dille özetliyoruz.',
    publishedAt: '2026-11-10T09:00:00.000Z',
    category: FALLBACK_CATEGORIES[0],
    coverImageUrl: null,
    coverImageAlt: null,
    readingTimeMinutes: 3,
    isPlaceholder: true,
    body: [
      {
        _type: 'block',
        _key: 'p1',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: '[ÖRNEK İÇERİK — Nisa Hanım kendi blog yazılarını /studio panelinden yayınladığında bu örnek yazı otomatik olarak yerini gerçek yazılara bırakır.]',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'p2',
        style: 'h2',
        children: [{ _type: 'span', text: 'İlk görüşmeye hazırlanmak gerekiyor mu?' }],
      },
      {
        _type: 'block',
        _key: 'p3',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: 'İlk değerlendirme seansına gelmeden önce her şeyi düzenli bir sıraya koymanız gerekmez. Sizi bugün desteğe yönelten temel zorlanmaları, günlük yaşamınızı nasıl etkilediğini ve terapiden beklentilerinizi kendi hızınızda konuşmak yeterlidir.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'p4',
        style: 'h2',
        children: [{ _type: 'span', text: 'Ankara yüz yüze veya online seans çerçevesi' }],
      },
      {
        _type: 'block',
        _key: 'p5',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: 'Görüşmeler ister Ankara’da yüz yüze ister çevrim içi yapılsın, aynı etik gizlilik ilkesi ve düzenli görüşme çerçevesi geçerlidir. İlk seansın sonunda birlikte nasıl bir yol izleyeceğimizi netleştiririz.',
          },
        ],
      },
    ],
  },
  {
    slug: 'kaygi-ile-mucadele-degil-onu-anlamak',
    title: 'Kaygıyı Bastırmak Yerine Ne Anlatmak İstediğini Dinlemek',
    excerpt:
      '[ÖRNEK YAZI] Zihnin sürekli tetikte olduğu dönemlerde kaygıyla savaşmak yerine onu düzenlemenin sağlıklı yolları üzerine kısa bir çerçeve.',
    publishedAt: '2026-11-02T09:00:00.000Z',
    category: FALLBACK_CATEGORIES[1],
    coverImageUrl: null,
    coverImageAlt: null,
    readingTimeMinutes: 2,
    isPlaceholder: true,
    body: [
      {
        _type: 'block',
        _key: 'k1',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: '[ÖRNEK İÇERİK — /studio üzerinden yeni yazı eklendiğinde bu yer tutucu yazı otomatik olarak güncellenecektir.]',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'k2',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: 'Kaygı, çoğu zaman tehlikeye karşı bedenin ve zihnin geliştirdiği koruyucu bir alarmdır. Ancak alarm gereğinden sık çalmaya başladığında günlük işlevselliği, uykuyu ve ilişkileri yorabilir. Yetişkin bireysel psikoterapide amaç kaygıyı tamamen yok etmekten çok, tetikleyicilerini tanımak ve duygu düzenleme kapasitesini güçlendirmektir.',
          },
        ],
      },
    ],
  },
  {
    slug: 'yetiskin-iliskilerinde-saglikli-sinirlar',
    title: 'Yetişkin İlişkilerinde Sağlıklı Sınırlar Koymak Neden Zorlaşır?',
    excerpt:
      '[ÖRNEK YAZI] Hayır demekle suçluluk hissetmek arasındaki döngüyü fark etmek ve ilişkilerde daha dengeli bir duruş geliştirmek üzerine.',
    publishedAt: '2026-10-24T09:00:00.000Z',
    category: FALLBACK_CATEGORIES[2],
    coverImageUrl: null,
    coverImageAlt: null,
    readingTimeMinutes: 2,
    isPlaceholder: true,
    body: [
      {
        _type: 'block',
        _key: 's1',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: '[ÖRNEK İÇERİK — Bu alan Sanity yönetim panelinden eklenecek gerçek yazılar için yer tutucu olarak sunulmaktadır.]',
          },
        ],
      },
      {
        _type: 'block',
        _key: 's2',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: 'Sınır koymak duvar örmek değildir; kendi ihtiyaçlarınızı ve sınırlarınızı karşı tarafa açık, sakin ve tutarlı bir biçimde ifade edebilmektir. Terapi süreci, tekrar eden ilişki kalıplarını güvenli bir ortamda fark etmenize alan açar.',
          },
        ],
      },
    ],
  },
];
