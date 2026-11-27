export interface WorkingAreaItem {
  id: string;
  title: string;
  summary: string;
  detail: string;
}

export const WORKING_AREAS: WorkingAreaItem[] = [
  {
    id: 'kaygi-ve-stres',
    title: 'Kaygı, panik ve sürekli tetikte olma hâli',
    summary:
      'Günlük yaşamı zorlaştıran yoğun endişe, bedensel kaygı belirtileri, panik atak deneyimleri ve belirsizliğe tahammül güçlüğü üzerine bireysel psikoterapi çalışması.',
    detail: '[METİN DÜZENLENEBİLİR — Nisa Hanım’ın klinik çalışma kapsamına göre güncellenecektir.]',
  },
  {
    id: 'duygu-durum-ve-depresyon',
    title: 'Depresif duygudurum, isteksizlik ve tükenmişlik',
    summary:
      'Uzun süren keyifsizlik, enerji kaybı, anlam arayışı, iş veya yaşam kaynaklı tükenmişlik dönemlerinde duygusal yükü birlikte ele alma süreci.',
    detail: '[METİN DÜZENLENEBİLİR — Nisa Hanım’ın klinik çalışma kapsamına göre güncellenecektir.]',
  },
  {
    id: 'iliskiler-ve-sinirlar',
    title: 'İlişki döngüleri, bağlanma ve sınır koyma',
    summary:
      'Romantik ilişkilerde, aile içinde veya sosyal çevrede tekrar eden zorlayıcı kalıpları fark etme, sağlıklı sınırlar kurma ve ayrılık süreçleriyle çalışma.',
    detail: '[METİN DÜZENLENEBİLİR — Nisa Hanım’ın klinik çalışma kapsamına göre güncellenecektir.]',
  },
  {
    id: 'oz-deger-ve-mukemmeliyetcilik',
    title: 'Öz-değer, öz-eleştiri ve mükemmeliyetçilik',
    summary:
      'Sürekli yetersizlik hissi, sert iç eleştirmen, hata yapma korkusu ve başkalarının beklentileri arasında kendi sesini bulma üzerine derinlemesine çalışma.',
    detail: '[METİN DÜZENLENEBİLİR — Nisa Hanım’ın klinik çalışma kapsamına göre güncellenecektir.]',
  },
  {
    id: 'yasam-gecisleri-ve-yas',
    title: 'Yaşam geçişleri, kayıp ve yas süreçleri',
    summary:
      'Şehir veya iş değişikliği, yeni sorumluluklar, kayıp ve yas gibi yaşamın kırılma dönemlerinde uyum sağlama ve duygusal alanı güvenli biçimde tutma.',
    detail: '[METİN DÜZENLENEBİLİR — Nisa Hanım’ın klinik çalışma kapsamına göre güncellenecektir.]',
  },
];
