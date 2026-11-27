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
    description: 'Bilişsel Davranışçı Terapi (BDT), ilk değerlendirme seansı ve online terapi süreci.',
  },
  {
    title: 'Kaygı ve Duygu Düzenleme',
    slug: 'kaygi-ve-duygu-duzenleme',
    description: 'Kaygı bozuklukları, panik atak ve günlük yaşamda duygu düzenleme üzerine yazılar.',
  },
  {
    title: 'İlişkiler ve Sınırlar',
    slug: 'iliskiler-ve-sinirlar',
    description: 'Yetişkin ilişkileri, bağlanma kalıpları ve sağlıklı sınır koyma pratikleri.',
  },
];

export const FALLBACK_POSTS: BlogPostDetail[] = [
  {
    slug: 'terapiye-baslarken-ilk-degerlendirme-seansi',
    title: 'Bilişsel Davranışçı Terapi (BDT) Nedir? İlk Değerlendirme Seansında Sizi Ne Bekler?',
    excerpt:
      'Bilişsel Davranışçı Terapi’nin nasıl işlediğini, ilk değerlendirme seansında nelerin konuşulduğunu ve yetişkin bireysel psikoterapiye başlarken bilmeniz gereken temel noktaları özetliyoruz.',
    seoTitle: 'Bilişsel Davranışçı Terapi (BDT) Nedir? İlk Değerlendirme Seansı',
    seoDescription:
      'Bilişsel Davranışçı Terapi (BDT) nasıl işler, ilk değerlendirme seansında ne konuşulur? Ankara Çankaya ve online yetişkin psikoterapi süreci rehberi.',
    publishedAt: '2026-11-18T09:00:00.000Z',
    category: FALLBACK_CATEGORIES[0],
    coverImageUrl: null,
    coverImageAlt: null,
    readingTimeMinutes: 4,
    body: [
      {
        _type: 'block',
        _key: 'bdt-1',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: 'Psikoterapiye başlamayı düşünen pek çok yetişkin için en belirsiz adım ilk görüşmedir. “Nereden başlayacağım?”, “Her şeyi sırayla anlatmam gerekir mi?” ya da “Bilişsel Davranışçı Terapi tam olarak nasıl bir süreçtir?” gibi sorular oldukça doğaldır.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'bdt-2',
        style: 'h2',
        children: [{ _type: 'span', text: 'Bilişsel Davranışçı Terapi (BDT) nasıl çalışır?' }],
      },
      {
        _type: 'block',
        _key: 'bdt-3',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: 'Bilişsel Davranışçı Terapi; yaşadığımız olayların kendisinden çok, o olayları nasıl yorumladığımızın duygularımızı ve davranışlarımızı şekillendirdiği ilkesine dayanır. Günlük hayatta fark etmeden tekrar ettiğimiz otomatik düşünceler, yoğun kaygı, çökkünlük ya da kaçınma döngülerini besleyebilir.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'bdt-4',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: 'BDT sürecinde terapist ve danışan iş birliği içinde çalışır. Amaç yalnızca anlık bir rahatlama sağlamak değil; kişinin kendi düşünce kalıplarını tanıyabilmesi, gerçekçi değerlendirmeler yapabilmesi ve ileride benzer zorlanmalarla karşılaştığında kullanabileceği kalıcı baş etme becerileri kazanmasıdır.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'bdt-5',
        style: 'h2',
        children: [{ _type: 'span', text: 'İlk değerlendirme seansına hazırlanmak gerekiyor mu?' }],
      },
      {
        _type: 'block',
        _key: 'bdt-6',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: 'İlk değerlendirme seansına gelmeden önce uzun bir liste çıkarmanız ya da tüm yaşam öykünüzü eksiksiz özetlemeniz gerekmez. Sizi bugün desteğe yönelten temel zorlanmaları, günlük yaşamınızı nasıl etkilediğini ve terapiden beklentilerinizi kendi hızınızda paylaşmanız yeterlidir.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'bdt-7',
        style: 'h2',
        children: [{ _type: 'span', text: 'Çankaya yüz yüze ve online seans çerçevesi' }],
      },
      {
        _type: 'block',
        _key: 'bdt-8',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: 'Görüşmeler ister Ankara Çankaya’da yüz yüze ister çevrim içi yapılsın, aynı meslek etiği, gizlilik ilkesi ve düzenli görüşme çerçevesi geçerlidir. İlk değerlendirme seansının sonunda birlikte nasıl bir yol izleyeceğimizi ve görüşme sıklığını netleştiririz.',
          },
        ],
      },
    ],
  },
  {
    slug: 'kaygi-ile-mucadele-degil-onu-anlamak',
    title: 'Kaygı ve Panik Atak Anlarında Zihin Nasıl Çalışır? Kaçınma Döngüsünü Anlamak',
    excerpt:
      'Yoğun kaygı ve panik anlarında bedensel belirtilerin nasıl felaketleştirildiğini, kaçınma davranışının kaygıyı neden büyüttüğünü ve BDT yaklaşımıyla bu döngünün nasıl ele alındığını inceliyoruz.',
    seoTitle: 'Kaygı ve Panik Atak Anlarında Zihin Nasıl Çalışır? (BDT Yaklaşımı)',
    seoDescription:
      'Kaygı bozukluğu ve panik atak sırasında düşünce-duygu-davranış döngüsü nasıl işler? Kaçınma davranışını kırmada Bilişsel Davranışçı Terapi (BDT) yaklaşımı.',
    publishedAt: '2026-11-11T09:00:00.000Z',
    category: FALLBACK_CATEGORIES[1],
    coverImageUrl: null,
    coverImageAlt: null,
    readingTimeMinutes: 4,
    body: [
      {
        _type: 'block',
        _key: 'kaygi-1',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: 'Kaygı, aslında bedenin ve zihnin olası bir tehlikeye karşı geliştirdiği koruyucu bir alarm sistemidir. Ancak bu alarm gerçek bir tehlike yokken de sık sık çalmaya başladığında, günlük yaşamı, uykuyu, iş odağını ve sosyal ilişkileri belirgin biçimde yormaya başlar.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'kaygi-2',
        style: 'h2',
        children: [{ _type: 'span', text: 'Bedensel duyumların felaketleştirilmesi' }],
      },
      {
        _type: 'block',
        _key: 'kaygi-3',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: 'Panik anlarında kalp çarpıntısı, nefesin yetmediği hissi, baş dönmesi veya göğüste sıkışma gibi bedensel tepkiler hızla “Kontrolümü kaybediyorum” ya da “Şimdi kötü bir şey olacak” şeklinde yorumlanabilir. Zihin bu yorumu gerçek bir tehlike olarak algıladığında adrenalin artar ve bedensel belirtiler daha da şiddetlenir.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'kaygi-4',
        style: 'h2',
        children: [{ _type: 'span', text: 'Kaçınma davranışı neden kısa vadede rahatlatıp uzun vadede zorlaştırır?' }],
      },
      {
        _type: 'block',
        _key: 'kaygi-5',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: 'Kaygıyı tetikleyen ortamlardan uzaklaşmak, kalabalığa girmemek ya da sürekli güvence aramak o an için hızlı bir rahatlama sağlar. Fakat beyin bu kaçınmayı “Demek ki gerçekten tehlikeliydi, kaçtığım için kurtuldum” şeklinde kaydeder. Böylece bir sonraki karşılaşmada alarm daha erken ve daha güçlü çalar.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'kaygi-6',
        style: 'h2',
        children: [{ _type: 'span', text: 'BDT ile kaygıyı yönetmek' }],
      },
      {
        _type: 'block',
        _key: 'kaygi-7',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: 'Bilişsel Davranışçı Terapi’de hedef kaygıyı sıfırlamak değil; felaketleştirici düşünceleri gerçekçi biçimde değerlendirmeyi öğrenmek ve kaçınma döngüsünü güvenli, kademeli adımlarla dönüştürmektir. Süreç kişiye özel bir hızda ilerler.',
          },
        ],
      },
    ],
  },
  {
    slug: 'yetiskin-iliskilerinde-saglikli-sinirlar',
    title: 'Yetişkin İlişkilerinde Sağlıklı Sınırlar Koymak: Suçluluk Döngüsünü Anlamak',
    excerpt:
      'Hayır demekle suçluluk hissetmek arasındaki döngüyü fark etmek, başkalarını kırmadan kendi ihtiyaçlarınızı ifade edebilmek ve ilişkilerde daha dengeli sınırlar kurmak üzerine.',
    seoTitle: 'Yetişkin İlişkilerinde Sağlıklı Sınırlar Koymak ve Suçluluk Döngüsü',
    seoDescription:
      'İlişkilerde hayır diyememek ve suçluluk hissetmek neden oluşur? Yetişkin bireysel psikoterapide sağlıklı sınır koyma ve iletişim becerileri.',
    publishedAt: '2026-11-04T09:00:00.000Z',
    category: FALLBACK_CATEGORIES[2],
    coverImageUrl: null,
    coverImageAlt: null,
    readingTimeMinutes: 3,
    body: [
      {
        _type: 'block',
        _key: 'sinir-1',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: 'Pek çok yetişkin, bir isteğe “hayır” dediğinde ya da kendi ihtiyacını dile getirdiğinde hemen ardından yoğun bir suçluluk veya bencil olduğu düşüncesiyle karşılaşır. Zamanla başkalarını üzmemek adına kendi sınırlarını ertelemek, ilişkilerde sessiz bir tükenmişliğe ve kırgınlığa dönüşebilir.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'sinir-2',
        style: 'h2',
        children: [{ _type: 'span', text: 'Sınır koymak duvar örmek değildir' }],
      },
      {
        _type: 'block',
        _key: 'sinir-3',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: 'Sağlıklı sınır, karşınızdaki kişiyi dışlamak ya da ilişkiyi soğutmak anlamına gelmez. Aksine neye evet, neye hayır diyebileceğinizi açık ve sakin bir dille paylaşmak, ilişkinin tahminler ve bastırılmış öfkeler yerine gerçek bir şeffaflık üzerinde ilerlemesini sağlar.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'sinir-4',
        style: 'h2',
        children: [{ _type: 'span', text: 'Sınır koymayı zorlaştıran otomatik düşünceler' }],
      },
      {
        _type: 'block',
        _key: 'sinir-5',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: '“Hayır dersem benden uzaklaşır”, “İyi bir insan her zaman yardımcı olur” veya “Kendi ihtiyacımı söylemem bencilliktir” gibi temel inançlar, sınır koyma anında yoğun kaygı yaratır. Yetişkin bireysel psikoterapi sürecinde bu inançların kökeni incelenir ve günlük yaşamda uygulanabilir, net iletişim cümleleri üzerine çalışılır.',
          },
        ],
      },
    ],
  },
  {
    slug: 'online-psikoterapi-etkili-mi-nasil-isler',
    title: 'Online Psikoterapi Etkili mi? Başlamadan Önce Bilmeniz Gerekenler',
    excerpt:
      'Online psikoterapinin bilimsel etkililiği, gizlilik ve mahremiyet standartları, seans ortamı hazırlığı ve yurt dışından ya da farklı şehirlerden terapiye başlama süreci.',
    seoTitle: 'Online Psikoterapi Etkili mi? Nasıl İşler ve Güvenli midir?',
    seoDescription:
      'Online psikoterapi yüz yüze terapi kadar etkili midir? Gizlilik, seans hazırlığı ve Türkiye geneli / yurt dışından online BDT yetişkin psikoterapi rehberi.',
    publishedAt: '2026-10-27T09:00:00.000Z',
    category: FALLBACK_CATEGORIES[0],
    coverImageUrl: null,
    coverImageAlt: null,
    readingTimeMinutes: 3,
    body: [
      {
        _type: 'block',
        _key: 'onl-1',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: 'Farklı bir şehirde yaşamak, yoğun iş temposu ya da yurt dışında anadilinde psikolojik destek aramak, online psikoterapiyi yetişkinler için güçlü ve erişilebilir bir seçenek hâline getirmiştir.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'onl-2',
        style: 'h2',
        children: [{ _type: 'span', text: 'Online terapi yüz yüze terapi kadar etkili midir?' }],
      },
      {
        _type: 'block',
        _key: 'onl-3',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: 'Güncel klinik araştırmalar, özellikle Bilişsel Davranışçı Terapi (BDT) yönelimli çalışmalarda çevrim içi yürütülen psikoterapinin yüz yüze seanslarla benzer düzeyde etkili olduğunu göstermektedir. Belirleyici olan; düzenli seans çerçevesi, güven temelli terapötik iş birliği ve klinik yetkinliktir.',
          },
        ],
      },
      {
        _type: 'block',
        _key: 'onl-4',
        style: 'h2',
        children: [{ _type: 'span', text: 'Gizlilik ve seans ortamı için küçük hazırlıklar' }],
      },
      {
        _type: 'block',
        _key: 'onl-5',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: 'Online görüşmelerde ses veya görüntü kaydı alınmaz. Seans sırasında yalnızca sizin bulunduğunuz sessiz bir alan seçmeniz, mümkünse kulaklık kullanmanız ve bildirimleri sessize almanız dikkatinizi korumanıza ve kendinizi güvende hissetmenize yardımcı olur.',
          },
        ],
      },
    ],
  },
];
