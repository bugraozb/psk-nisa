export interface WorkingAreaItem {
  id: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  summary: string;
  detail: string;
  howBdtHelps: string;
  commonExperiences: string[];
  relatedCategorySlug: string;
}

export const WORKING_AREAS: WorkingAreaItem[] = [
  {
    id: 'kaygi-ve-stres',
    title: 'Kaygı, panik ve sürekli tetikte olma hâli',
    seoTitle: 'Ankara Kaygı ve Panik Terapisi (BDT) | Çankaya & Online',
    seoDescription:
      'Ankara Çankaya yüz yüze ve online Bilişsel Davranışçı Terapi (BDT) ile kaygı, panik atak, sürekli endişe ve stres üzerine yetişkin bireysel psikoterapi.',
    summary:
      'Günlük yaşamı zorlaştıran yoğun endişe, bedensel kaygı belirtileri, panik atak deneyimleri ve belirsizliğe tahammül güçlüğü üzerine bireysel psikoterapi çalışması.',
    detail:
      'BDT yönelimli çalışmada kaygıyı besleyen otomatik düşünceler, kaçınma döngüleri ve bedensel tetikleyiciler adım adım ele alınır.',
    howBdtHelps:
      'Bilişsel Davranışçı Terapi, kaygıyı tamamen yok etmeye çalışmak yerine zihnin tehlike algısını gerçekçi biçimde değerlendirmeyi ve kaçınma davranışlarını kademeli olarak dönüştürmeyi hedefler. Ankara Çankaya’da yüz yüze veya online seanslarda günlük yaşama uyarlanabilir baş etme becerileri üzerinde çalışılır.',
    commonExperiences: [
      'Zihnin sürekli olası olumsuz senaryolara takılması ve dinlenememe hissi',
      'Kalp çarpıntısı, nefes darlığı veya kontrolü kaybetme korkusuyla gelen panik anları',
      'Belirsiz durumlardan, kalabalıklardan veya değerlendirilme ihtimalinden kaçınma',
      'İş, akademik süreçler veya gündelik sorumluluklar karşısında kronik gerginlik',
    ],
    relatedCategorySlug: 'kaygi-ve-duygu-duzenleme',
  },
  {
    id: 'duygu-durum-ve-depresyon',
    title: 'Depresif duygudurum, isteksizlik ve tükenmişlik',
    seoTitle: 'Ankara Depresyon ve Tükenmişlik Psikoterapisi | Çankaya & Online',
    seoDescription:
      'Ankara Çankaya yüz yüze ve online yetişkin bireysel psikoterapi: depresif duygudurum, isteksizlik, enerji kaybı ve tükenmişlik üzerine BDT çalışması.',
    summary:
      'Uzun süren keyifsizlik, enerji kaybı, anlam arayışı, iş veya yaşam kaynaklı tükenmişlik dönemlerinde duygusal yükü birlikte ele alma süreci.',
    detail:
      'Duygudurumu ağırlaştıran düşünce kalıpları ve geri çekilme döngüleri güvenli, yargısız bir tempoda çalışılır.',
    howBdtHelps:
      'Depresif dönemlerde zihin, olayları ve kişinin kendisini olduğundan daha umutsuz bir çerçeveden değerlendirme eğiliminde olabilir. BDT yaklaşımıyla küçük, uygulanabilir günlük adımlar, duygu düzenleme ve öz-şefkatli düşünme pratikleri birlikte yapılandırılır.',
    commonExperiences: [
      'Daha önce keyif veren etkinliklere karşı belirgin isteksizlik ve yorgunluk',
      'Sabahları güne başlamakta veya günlük rutinleri sürdürmekte zorlanma',
      'İş ve sorumluluk temposu içinde duygusal tükenmişlik ve kopukluk hissi',
      'Suçluluk, umutsuzluk veya yoğun içsel ağırlık düşünceleri',
    ],
    relatedCategorySlug: 'kaygi-ve-duygu-duzenleme',
  },
  {
    id: 'iliskiler-ve-sinirlar',
    title: 'İlişki döngüleri, bağlanma ve sınır koyma',
    seoTitle: 'İlişki Döngüleri ve Sınır Koyma Psikoterapisi | Ankara & Online',
    seoDescription:
      'Yetişkin ilişkilerinde tekrarlayan döngüler, bağlanma zorlanmaları, ayrılık süreci ve sağlıklı sınır koyma üzerine Ankara Çankaya ve online psikoterapi.',
    summary:
      'Romantik ilişkilerde, aile içinde veya sosyal çevrede tekrar eden zorlayıcı kalıpları fark etme, sağlıklı sınırlar kurma ve ayrılık süreçleriyle çalışma.',
    detail:
      'İlişkisel beklentiler, suçluluk hissi olmadan hayır diyebilme ve açık iletişim becerileri üzerine bireysel çalışma yürütülür.',
    howBdtHelps:
      'İlişkilerde tekrar eden çatışma ve uzaklaşma döngüleri çoğu zaman öğrenilmiş iletişim alışkanlıkları ve temel inançlarla bağlantılıdır. Bireysel psikoterapi, kendi ihtiyaçlarınızı netleştirmenize ve ilişkilerde daha dengeli sınırlar kurmanıza alan açar.',
    commonExperiences: [
      'Başkalarını kırmamak için kendi sınırlarını ve ihtiyaçlarını sürekli erteleme',
      'Farklı ilişkilerde benzer hayal kırıklığı veya çatışma döngülerini tekrar yaşama',
      'Yakınlık kurma ile terk edilme/reddedilme kaygısı arasında sıkışma',
      'Ayrılık sonrası toparlanma ve yeni yaşam düzenine uyum sağlamakta zorlanma',
    ],
    relatedCategorySlug: 'iliskiler-ve-sinirlar',
  },
  {
    id: 'oz-deger-ve-mukemmeliyetcilik',
    title: 'Öz-değer, öz-eleştiri ve mükemmeliyetçilik',
    seoTitle: 'Öz-Değer ve Mükemmeliyetçilik Terapisi | Ankara & Online BDT',
    seoDescription:
      'Yetersizlik hissi, sert öz-eleştiri, erteleme döngüsü ve mükemmeliyetçilik üzerine Ankara Çankaya ve online BDT yönelimli yetişkin psikoterapisi.',
    summary:
      'Sürekli yetersizlik hissi, sert iç eleştirmen, hata yapma korkusu ve başkalarının beklentileri arasında kendi sesini bulma üzerine derinlemesine çalışma.',
    detail:
      'Katı standartları ve kendini yargılama alışkanlıklarını esnetmeye yönelik BDT temelli çalışma yürütülür.',
    howBdtHelps:
      'Mükemmeliyetçilik çoğu zaman yüksek performansla karıştırılsa da arka planda yoğun hata korkusu, erteleme ve yetersizlik duygusu barındırır. BDT seanslarında gerçekçi standartlar oluşturma ve daha dengeli bir iç diyalog geliştirme üzerinde çalışılır.',
    commonExperiences: [
      'Başarıya rağmen “yeterince iyi değilim” düşüncesinin sürmesi',
      'Hata yapma kaygısıyla işleri erteleme veya aşırı kontrol etme',
      'Başkalarının onayına göre kendi değerini ölçme eğilimi',
      'Küçük aksaklıklarda kendine karşı acımasız bir iç eleştiri geliştirme',
    ],
    relatedCategorySlug: 'psikoterapi-sureci',
  },
  {
    id: 'yasam-gecisleri-ve-yas',
    title: 'Yaşam geçişleri, kayıp ve yas süreçleri',
    seoTitle: 'Yaşam Geçişleri ve Yas Süreci Psikoterapisi | Ankara & Online',
    seoDescription:
      'Şehir veya iş değişikliği, yeni yaşam dönemleri, kayıp ve yas süreçlerinde Ankara Çankaya yüz yüze ve online yetişkin bireysel psikoterapi desteği.',
    summary:
      'Şehir veya iş değişikliği, yeni sorumluluklar, kayıp ve yas gibi yaşamın kırılma dönemlerinde uyum sağlama ve duygusal alanı güvenli biçimde tutma.',
    detail:
      'Değişim ve kayıp dönemlerinde acele etmeden, kendi ritminizde duygusal uyum ve yeniden yapılanma hedeflenir.',
    howBdtHelps:
      'Büyük yaşam değişiklikleri ve kayıplar mevcut dengeyi sarsabilir. Bireysel psikoterapi, yasın ve belirsizliğin doğal duygularına yer açarken yeni döneme uyum sağlamanız için düzenli bir destek alanı sunar.',
    commonExperiences: [
      'Sevilen birinin veya önemli bir yaşam düzeninin kaybı sonrası derin boşluk hissi',
      'Yeni bir şehir, iş veya sorumluluk dönemine uyum sağlamakta zorlanma',
      'Eski düzenle yeni yaşam arasında sıkışmışlık ve yönsüzlük duygusu',
      'Duyguları bastırma ile bunalma arasında gidip gelme',
    ],
    relatedCategorySlug: 'psikoterapi-sureci',
  },
];

export function getWorkingAreaBySlug(slug: string): WorkingAreaItem | undefined {
  return WORKING_AREAS.find((area) => area.id === slug);
}
