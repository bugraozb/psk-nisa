# nisaaygun.com — Website Tasarım Dokümanı

**Tarih:** 2026-11-27  
**Alan Adı:** `nisaaygun.com` (Google Workspace üzerinden alındı)  
**Sahibi / Marka:** Klinik Psikolog Nisa Aygün  
**Dil:** Türkçe (`tr`)  
**Hedef Kitle:** Ankara (yüz yüze) ve Türkiye geneli (online) — Yetişkin Bireysel Psikoterapi  

---

## 1. Amaç ve Neden

`nisaaygun.com`, Klinik Psikolog Nisa Aygün'ün dijital görünürlüğünü ve danışan iletişimini taşıyan ana web sitesidir. Sitenin temel amacı:
- Google aramalarında hem **Ankara yerel aramalarında** hem de **online yetişkin psikoterapi** aramalarında organik olarak görünür olmak (SEO),
- İlk ziyarette sakin, yetkin ve samimi bir **güven hissi** oluşturmak,
- Nisa Hanım'ın tarayıcıdan teknik destek olmadan **blog yazıları yayınlayabilmesini** sağlamak,
- Ziyaretçiyi baskısız ama zahmetsiz biçimde **WhatsApp** veya **site içi iletişim formu** üzerinden ilk değerlendirme seansı için iletişime yönlendirmek.

---

## 2. Hedefler, Hedef Dışı Olanlar ve Anti-Hedefler

### Hedefler
- **SEO-öncelikli mimari:** Sunucu tarafında üretilen (SSR/ISR) sayfalar, Türkçe semantik URL'ler, dinamik `sitemap.xml`, `robots.txt`, sayfa bazlı OpenGraph/meta etiketleri ve yapısal veri (JSON-LD: `Person`, `LocalBusiness`, `BlogPosting`, `BreadcrumbList`).
- **Özgün görsel kimlik:** Verilen 5 renkli sıcak palet (`#480902`, `#937B25`, `#E6D1A4`, `#E1A93C`, `#B54B11`) etrafında, klinik psikolojiye yakışan sakin, editoryal ve dokunsal bir tasarım sistemi.
- **Kullanımı kolay Türkçe CMS:** `nisaaygun.com/studio` adresinde gömülü Sanity Studio ile yalnızca **blog yazıları, kategoriler ve temel site/iletişim ayarları** yönetimi. (Hakkımda ve Çalışma Alanları metinleri kod içinde düzenli TypeScript içerik modüllerinde tutulur.)
- **Çift kanallı iletişim:** Tek tıkla ön-doldurulmuş mesaj açan WhatsApp bağlantısı + doğrulamalı, spam korumalı ve Google Workspace e-postasına düşen site içi iletişim formu.
- **Dürüst yer tutucular (placeholder):** Hakkımda biyografisi, portre fotoğrafları, klinik adresi/telefonu ve blog içerikleri sonradan girileceği için uydurma metin/metrik/yorum yerine açıkça işaretlenmiş, kolayca değiştirilebilir düzenli yer tutucular.
- **Erişilebilirlik ve hız:** WCAG AA kontrast (normal metin ≥ 4.5:1, büyük metin ≥ 3:1), tam klavye erişimi, `prefers-reduced-motion` desteği ve mobil öncelikli akış.

### Hedef Dışı Olanlar (Bu Fazda Yapılmayacaklar)
- **Seans ücreti paylaşımı:** Sitede hiçbir yerde ücret/fiyat bilgisi yer almaz; seans detayları kişiye özel iletişimle paylaşılır.
- Ücretsiz kısa telefon/ön görüşme akışı (doğrudan ilk değerlendirme seansı planlanır).
- Online ödeme veya kredi kartı tahsilat altyapısı.
- Canlı takvim/randevu slot rezervasyon sistemi.
- Danışan girişi / üye paneli.
- Çoklu dil desteği (yalnızca Türkçe).

### Anti-Hedefler (Teknik Olarak Çalışsa Bile Başarısızlık Sayılacaklar)
- Yapay zeka şablonu hissi: başlık üstü küçük pill/eyebrow etiketler, sahte istatistikler ("500+ danışan", "%98 memnuniyet"), uydurma danışan yorumları, birbirinin kopyası 3'lü/6'lı ikonlu kart ızgaraları, mor-mavi gradyanlar, dekoratif yanıp sönen noktalar.
- Okunabilirlik kaybı: `#E6D1A4` veya `#E1A93C` üzerinde düşük kontrastlı açık metin kullanmak.
- Göz yoran veya terapi atmosferini bozan aşırı hareketli animasyonlar.

---

## 3. Kısıtlar ve Platform Kararları

- **Alan adı & E-posta:** `nisaaygun.com` Google Workspace'te kayıtlı.
  - Web yayını için Vercel `A` / `CNAME` kayıtları eklenir; mevcut Google Workspace **MX** (e-posta) kayıtlarına dokunulmaz.
  - İletişim formu e-postaları **Resend** üzerinden, mevcut alan adının ücretsiz bir alt alan adı olan `send.nisaaygun.com` (ek alan adı satın alımı gerektirmez) için eklenecek SPF/DKIM DNS kayıtlarıyla gönderilir.
- **Hosting:** Başlangıçta **Vercel (Hobby — ücretsiz)** planı kullanılacak. Siteden aktif danışan/iş akışı başladığında Vercel panelinden tek tıkla **Pro** plana geçilecek (kod veya DNS değişikliği gerektirmez).
- **Tasarım Skill Seti:**
  - `hallmark` (The Floor kuralları, hero-first, `sloplint --render` doğrulaması),
  - `design-system` (3 katmanlı CSS token mimarisi: `primitive → semantic → component`),
  - `frontend-design` (özgün tipografi, görsel hiyerarşi, ölçülü kompozisyon),
  - `a11y-debugging` (kontrast, klavye, odak ve mobil dokunma hedefi kontrolü).
- **Görsel ve Hareket İlham Kaynakları:**
  - `ui.watermelon.sh`: Temiz, dokunsal ve tepkisel arayüz bileşenleri.
  - `motion-primitives.com`: `motion/react` tabanlı ölçülü mikro-etkileşimler (akordeon/disclosure geçişleri, yumuşak metin/bölüm girişleri, dokunsal buton etkileşimleri).
  - `haikei.app`: Marka paletinde özel üretilmiş organik SVG dalga, katmanlı geçiş ve yumuşak form arka planları (sayfada abartısız, yalnızca 2-3 anlamlı geçiş noktasında).

---

## 4. Değerlendirilen Mimari Yaklaşımlar

| Yaklaşım | Özet | Ödünleşim | Karar |
|---|---|---|---|
| **1. Next.js (App Router) + Gömülü Sanity Studio (`/studio`) + Vercel** | Next.js + Tailwind CSS + Motion + Sanity Studio (`/studio`) + Resend iletişim formu. | Ücretsiz Sanity ve Resend hesabı kurulumu gerekir (tek seferlik ~5 dk). | **Seçildi** — En güçlü SEO, Nisa Hanım için en rahat Türkçe blog editörü, React/Motion ilhamlarıyla tam uyum, sıfır ayar Vercel yayını. |
| **2. Next.js + Keystatic (Git tabanlı) + Vercel** | Blog yazıları GitHub reposunda tutulur, `/keystatic` ile düzenlenir. | Nisa Hanım'ın GitHub hesabı gerekir; her yazı sonrası 1-2 dk build beklemesi olur. | Elendi. |
| **3. Next.js + Payload CMS (Postgres) + Vercel** | Kendi Postgres veritabanında tam CMS + form arşivi. | Veritabanı/migration bakım yükü bu aşama için gereksiz ağır. | Elendi. |

*(Hosting alternatifi olarak Cloudflare Pages/Workers + OpenNext de değerlendirildi; başlangıçta ödeme alınmadığı ve Next.js + Sanity Studio'nun en zahmetsiz çalıştığı platform olduğu için Vercel seçildi, iş akışı büyüdüğünde Pro'ya geçilecek.)*

---

## 5. Tasarım Sistemi ve Görsel Kimlik

### 5.1 Renk Paleti ve 3 Katmanlı Token Mimarisi (`tokens.css`)

Verilen 5 ana marka rengi **Primitive** katmanda tanımlanır; okuma konforu ve WCAG AA uyumu için `#E6D1A4` (parşömen) tonundan türetilmiş açık kâğıt zeminler ve `#480902` (derin bordo/maun) tonundan türetilmiş koyu mürekkep tonları eklenir:

**Primitive Token'lar:**
- `--color-oxblood: #480902` *(Derin bordo/maun — ana koyu çapa, başlıklar, koyu zemin bandı)*
- `--color-olive: #937B25` *(Antik zeytin/pirinç — ikincil vurgu, ince kenarlık/etiket detayları)*
- `--color-parchment: #E6D1A4` *(Sıcak parşömen — ikincil yüzey, yumuşak bölüm vurgusu)*
- `--color-ochre: #E1A93C` *(Bal sarısı — sıcak vurgu, koyu zemin üzerinde ikincil vurgu)*
- `--color-sienna: #B54B11` *(Yanık toprak/terracotta — ana etkileşim/CTA vurgusu)*
- `--color-paper-light: #FAF6EE` *(`#E6D1A4`'ten türetilmiş ana okuma zemini)*
- `--color-paper-soft: #F3EAD8` *(`#E6D1A4`'ten türetilmiş ikincil yüzey)*
- `--color-ink-deep: #2B0804` *(Yüksek kontrastlı gövde metni, `#FAF6EE` üzerinde >14:1 kontrast)*
- `--color-ink-muted: #5F433B` *(İkincil açıklama metni, `#FAF6EE` üzerinde >7:1 kontrast)*

**Semantic Token'lar:**
- `--surface-page: var(--color-paper-light)`
- `--surface-subtle: var(--color-paper-soft)`
- `--surface-parchment: var(--color-parchment)`
- `--surface-inverse: var(--color-oxblood)`
- `--text-primary: var(--color-ink-deep)`
- `--text-heading: var(--color-oxblood)`
- `--text-secondary: var(--color-ink-muted)`
- `--text-on-dark: var(--color-paper-light)`
- `--text-on-dark-muted: var(--color-parchment)`
- `--accent-primary: var(--color-sienna)`
- `--accent-primary-hover: #963C0C`
- `--accent-warm: var(--color-ochre)`
- `--accent-olive: var(--color-olive)`
- `--border-subtle: rgba(72, 9, 2, 0.12)`
- `--border-strong: rgba(72, 9, 2, 0.24)`
- `--focus-ring: var(--color-sienna)`

**Kontrast Kuralı:**
- `#E1A93C` (bal sarısı) ve `#937B25` (zeytin) asla açık zemin üzerinde ince gövde metni olarak kullanılmaz; dekoratif/yapısal vurgu, ikon veya koyu zemin (`#480902`) üzerinde yüksek kontrastlı detay olarak kullanılır.
- `#B54B11` (yanık toprak) ana buton arka planında açık kâğıt (`#FAF6EE`) metinle kullanılır (kontrast ≥ 4.8:1).

### 5.2 Tipografi *(Türkçe `latin-ext` Tam Destekli — `next/font/google`)*
- **Başlık Fontu (`--font-display`):** **Newsreader** *(sıcak, sakin editoryal serif; tek kelime italik klişesi kullanılmaz, ağırlık ve ölçekle hiyerarşi kurulur)*.
- **Gövde & Arayüz Fontu (`--font-body`):** **Plus Jakarta Sans** — okunaklı, modern-insancıl sans-serif. Gövde metni en az `16px–17px`, blog okuma satır genişliği `65ch–72ch`, satır yüksekliği `1.7`.
- **Etiketler:** Büyük harf + geniş harf aralıklı (`TRACKED CAPS`) etiketler ve H1 üstü eyebrow rozetler kullanılmaz; tüm etiketler cümle düzeninde, sakin gövde fontuyla yazılır.

### 5.3 Hareket ve Organik SVG Kuralları
- Yalnızca `transform` ve `opacity` animasyonları kullanılır (`transition: all` yasak).
- Tüm animasyonlar `prefers-reduced-motion: reduce` altında devre dışı kalır; JavaScript kapalıyken tüm içerik görünürdür.
- **Motion Primitives yaklaşımı:** Bölüm geçişlerinde tek bir sakin görünürlük ritmi, çalışma alanları listesinde pürüzsüz içerik açılımı (`disclosure/accordion`), butonlarda hafif dokunsal basılma geri bildirimi.
- **Haikei organik SVG'ler:** Hero görsel çerçevesinin arkasında yumuşak organik form, ana sayfa alt iletişim bandına (`#480902`) geçişte organik dalga ayırıcı (inline/React SVG bileşeni olarak, renkler CSS değişkenlerinden beslenir).

---

## 6. Bilgi Mimarisi ve Sayfa Yapısı

### Navigasyon (Header) *(Builder kararı: tekrarlayan link yok)*
- Sol: **Nisa Aygün** kelime logosu (`<a>` ile ana sayfaya döner).
- Orta: `Hakkımda`, `Çalışma Alanları`, `Yazılar` (yalnızca gerçekten var olan sayfalar; `İletişim` metin linki yerine sağda tek aksiyon butonu).
- Sağ tek ana aksiyon: `İletişime Geç` → `/iletisim` (mobilde erişilebilir menü çekmecesi).

### Sayfalar

1. **Ana Sayfa (`/`)**
   - **Hero (1280×800 ilk ekranda eksiksiz görünür):** Kısa, dingin H1 başlığı (≤7 kelime), Ankara yüz yüze ve online yetişkin bireysel psikoterapiyi net anlatan tek cümle, birincil aksiyon (`İlk Değerlendirme Talebi` → `/iletisim`) + ikincil aksiyon (`WhatsApp'tan Yazın` — gerçek numara tanımlı değilse güvenli biçimde `/iletisim` bölümüne yönlendirir), sağda portre fotoğrafı için organik çerçeveli net yer tutucu (`[FOTOĞRAF: Nisa Aygün Portre]`).
   - **Yaklaşım & Çalışma Biçimi:** Asimetrik iki sütunlu editoryal bölüm — Yetişkin bireysel psikoterapi odağı, etik/gizlilik ilkesi, Ankara yüz yüze ve online seans seçenekleri; terapi ekolü/biyografi detayları için `[METİN EKLENECEK]` alanı ve `/hakkimda` bağlantısı.
   - **Çalışma Alanları:** `ui.watermelon.sh` ve `motion-primitives` ruhunda etkileşimli açılır liste (tıklandığında her alanın kısa açıklamasını açan temiz satırlar — kaygı ve stres, duygu durum, ilişkiler ve sınırlar, yaşam geçişleri ve öz-değer gibi düzenlenebilir yer tutucu başlık/açıklamalar).
   - **İlk Değerlendirme Süreci:** Klişe "01/02/03 yuvarlak ikon" şablonu olmadan, danışanın ilk mesajı göndermesinden uygun gün/saat belirlenmesine ve doğrudan **ilk değerlendirme seansına** (Ankara yüz yüze veya online) kadar olan süreci sade ve sakin anlatan tipografik akış. Ücret bilgisi yer almaz.
   - **Yazılar (Blog Önizleme):** Sanity'den çekilen son 3 yazı (opsiyonel kapak görseli, kategori, tarih, okuma süresi, başlık, kısa özet). Sanity henüz bağlanmadıysa dürüst örnek/yer tutucu kartlarla çalışır.
   - **Kapanış İletişim Bandı:** Haikei organik dalga geçişiyle açılan derin `#480902` zemin; sakin bir davet cümlesi, WhatsApp butonu ve `/iletisim` formu bağlantısı.
   - **Footer:** Sade 3 gruplu yapı (Marka & Ankara/Online bilgisi, Sayfalar, Yasal/KVKK bağlantısı).

2. **Hakkımda (`/hakkimda`)**
   - Portre yer tutucusu, Nisa Hanım'ın biyografisi, lisans/yüksek lisans eğitimi, aldığı terapi eğitimleri/ekolleri ve klinik yaklaşımı için net işaretlenmiş (`[METİN EKLENECEK]`) düzenli bölümler. Kod içinde tek bir `src/content/about.ts` dosyasından yönetilir.

3. **Çalışma Alanları (`/calisma-alanlari`)**
   - Yetişkin bireysel psikoterapi kapsamı, çalışılan başlıklar, Ankara yüz yüze ve online seansların pratik işleyişi. Kod içinde `src/content/areas.ts` dosyasından yönetilir.

4. **Yazılar (`/yazilar`) ve Yazı Detayı (`/yazilar/[slug]`)**
   - URL sorgu parametresiyle (`?kategori=<slug>`) sunucu/ISR uyumlu kategori filtreleme.
   - Portable Text kelime sayısından otomatik hesaplanan okuma süresi (`~X dk okuma`).
   - Geniş boşluklu okuma tipografisi (`65ch–72ch`), yazı sonunda ortak Nisa Aygün yazar kutusu + WhatsApp/iletişim yönlendirmesi, `BlogPosting` JSON-LD şeması.
   - Kapak görseli opsiyoneldir (yüklenmemiş yazılarda tipografik başlık bloğuyla temiz görünür; yüklendiğinde `alt` metni zorunludur).

5. **İletişim (`/iletisim`)**
   - Sol sütun: Doğrudan WhatsApp ile yazma kartı (numara henüz girilmemişse yer tutucu bilgisi gösterir), e-posta, Ankara (semt yer tutucusu) yüz yüze ve online seans bilgisi.
   - Sağ sütun: Çalışan iletişim formu — `Ad Soyad`, `E-posta veya Telefon`, `Görüşme Tercihi` (`Ankara Yüz Yüze` / `Online` / `Henüz Karar Vermedim`), `Mesajınız`, `KVKK Aydınlatma Metni onayı`.
   - **Klinik güvenlik ve gizlilik notu *(Builder kararı)*:** Form altında sakin, kısa bir bilgilendirme notu: *"Lütfen bu formda hassas sağlık detayları paylaşmayın; yalnızca iletişim bilgilerinizi ve uygun olduğunuz zamanları yazmanız yeterlidir. Acil psikolojik destek gerektiren durumlarda lütfen 112 Acil Yardım Hattı'na başvurun."*
   - **Form teknik kurgusu *(Builder kararı)*:** Zod ile istemci + sunucu doğrulaması (e-posta veya Türkiye telefon formatı kabul edilir; `replyTo` yalnızca geçerli e-posta girildiğinde set edilir), honeypot + minimum gönderim süresi + hafif IP hız sınırlaması. Alıcı adresi `CONTACT_TO_EMAIL` ortam değişkeninden (yoksa Sanity `siteSettings.contactEmail`) alınır. `RESEND_API_KEY` girilmemişse yerel geliştirmede güvenli simülasyon/bilgilendirme yanıtı döner.

6. **Yönetim Paneli (`/studio/[[...tool]]`)**
   - Gömülü Sanity Studio; Türkçe alan etiketleri ve yalnızca 3 şema:
     - `post` (**Blog Yazısı**): Başlık, URL (slug), özet, opsiyonel kapak görseli (yüklendiğinde `alt` metni zorunlu), kategori referansı, yayın tarihi, Portable Text gövdesi, SEO başlığı ve meta açıklaması.
     - `category` (**Kategori**): Ad, slug, kısa açıklama.
     - `siteSettings` (**Site Ayarları**): WhatsApp numarası, ön-doldurulmuş WhatsApp mesajı, iletişim e-postası, Ankara ofis semt/adres metni, çalışma saatleri.
   - `NEXT_PUBLIC_SANITY_PROJECT_ID` henüz tanımlı değilse `/studio` çökmez; Türkçe kurulum adımlarını gösteren sade bir bilgilendirme ekranı gösterir *(Builder kararı)*.

7. **KVKK ve Gizlilik (`/gizlilik-ve-kvkk`)**
   - İletişim formu onay kutusunun bağlandığı, sonradan hukuki metinle güncellenebilir sade aydınlatma sayfası.

---

## 7. SEO ve Önbellekleme Mimarisi

- `metadataBase`: `https://nisaaygun.com`, her sayfada özgün Türkçe `title`, `description`, `canonical`, OpenGraph ve Twitter meta etiketleri.
- **Yerel + Online SEO:** Ana sayfa ve çalışma alanları metinlerinde doğal Türkçe akışla *"Ankara klinik psikolog"*, *"yetişkin bireysel psikoterapi"*, *"online psikoterapi"* anahtar kavramları.
- **Önbellekleme / Güncelleme *(Builder kararı)*:** Blog ve site ayarları için kısa süreli ISR (`revalidate = 60`) + isteğe bağlı Sanity webhook yenileme ucu (`/api/revalidate`).
- **Dinamik `sitemap.ts`:** Tüm statik sayfalar + Sanity'de yayında olan tüm blog yazıları.
- **`robots.ts`:** Tüm herkese açık sayfalar indekslenir, `/studio` ve `/api` arama motorlarına kapatılır.
- **JSON-LD:** `Person` + `LocalBusiness` (`addressLocality: "Ankara"`, `addressCountry: "TR"`, `areaServed`: Ankara & Türkiye Online; `streetAddress` ve `telephone` yalnızca `siteSettings`'te gerçek değer girildiğinde şemaya eklenir *(Builder kararı)*), blog yazılarında `BlogPosting` + `BreadcrumbList`.

---

## 8. Builder'a Bırakılan Kararlar ve Kurulum Notları

- **Bağımlılıklar:** Next.js (App Router, TypeScript), Tailwind CSS v4, `motion`, `sanity`, `next-sanity`, `@portabletext/react`, `resend`, `zod`.
- **Ortam Değişkenleri olmadan da çalışabilirlik:** Proje `.env.local` henüz doldurulmadan (`NEXT_PUBLIC_SANITY_PROJECT_ID`, `RESEND_API_KEY` yokken) hatasız derlenip açılır ve örnek yer tutucu yazılarla önizlenebilir.
- **Doğrulama:** Teslim öncesi `next build`, `hallmark` `sloplint --render` kontrolü, WCAG AA kontrast ve klavye/mobil testleri çalıştırılır.
- **Yayına Alma Rehberi:** Kurulum sonunda `nisaaygun.com` için Google Workspace MX kayıtlarını bozmadan Vercel web DNS + `send.nisaaygun.com` Resend SPF/DKIM doğrulama adımlarını anlatan kısa rehber (`docs/deployment-guide.md`) eklenir.
