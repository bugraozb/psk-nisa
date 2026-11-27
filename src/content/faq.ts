export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'bdt-nasil-isler',
    question: 'Bilişsel Davranışçı Terapi (BDT) nasıl işler?',
    answer:
      'Bilişsel Davranışçı Terapi; düşünceler, duygular ve davranışlar arasındaki ilişkiyi birlikte incelemeye dayanan, bilimsel temelli ve yapılandırılmış bir psikoterapi yaklaşımıdır. Günlük yaşamda zorlayıcı döngüleri fark etmek ve işlevsel baş etme becerileri geliştirmek üzerine çalışılır.',
  },
  {
    id: 'ankara-cankaya-ve-online',
    question: 'Ankara Çankaya’da yüz yüze mi yoksa online mı görüşme yapılıyor?',
    answer:
      'Her iki seçenek de mevcuttur. Ankara Çankaya’daki ofiste yüz yüze bireysel psikoterapi görüşmeleri yapıldığı gibi, Türkiye’nin farklı şehirlerinden veya yurt dışından başvuran yetişkinlerle çevrim içi (online) seanslar da yürütülmektedir.',
  },
  {
    id: 'online-terapi-etkili-mi',
    question: 'Online psikoterapi yüz yüze terapi kadar etkili midir?',
    answer:
      'Bilimsel araştırmalar, özellikle Bilişsel Davranışçı Terapi yönelimli çalışmalarda online psikoterapinin yüz yüze görüşmelerle benzer etkinlik gösterdiğini ortaya koymaktadır. Sessiz, gizliliğinizi koruyabileceğiniz bir ortam ve stabil bir internet bağlantısı seans verimliliği için yeterlidir.',
  },
  {
    id: 'ilk-degerlendirme-seansi',
    question: 'İlk değerlendirme seansında ne konuşulur?',
    answer:
      'İlk değerlendirme seansında başvuru nedeniniz, şu an sizi zorlayan temel alanlar, yaşam öykünüzün öne çıkan noktaları ve terapiden beklentileriniz ele alınır. Seans sonunda birlikte nasıl bir terapi çerçevesi izleneceği netleştirilir.',
  },
  {
    id: 'gizlilik-ilkesi',
    question: 'Terapi görüşmelerinde gizlilik nasıl korunur?',
    answer:
      'Tüm yüz yüze ve online görüşmeler, klinik psikoloji meslek etiği ve gizlilik ilkesi çerçevesinde yürütülür. Görüşme kayıtları alınmaz ve paylaştığınız bilgiler açık onayınız veya yasal zorunluluklar dışında üçüncü kişilerle paylaşılmaz.',
  },
  {
    id: 'seans-sikligi',
    question: 'Seans sıklığı ve randevu düzeni nasıl belirlenir?',
    answer:
      'Yetişkin bireysel psikoterapide başlangıç döneminde genellikle haftada bir düzenli görüşme önerilir. Süreç ilerledikçe ihtiyaçlarınıza göre sıklık birlikte yeniden değerlendirilir; randevu gün ve saatleri doğrudan iletişimle planlanır.',
  },
];
