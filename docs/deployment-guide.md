# nisaaygun.com Yayına Alma ve Kurulum Rehberi

Bu rehber, `nisaaygun.com` sitesini Vercel üzerinde yayına almak, Google Workspace e-posta (MX) kayıtlarını bozmadan alan adını bağlamak, Sanity blog panelini (`/studio`) ve Resend iletişim formunu aktif etmek için gereken adımları özetler.

---

## 1. Sanity Yönetim Paneli (`/studio`) Kurulumu

1. [sanity.io](https://www.sanity.io) üzerinde ücretsiz bir hesap açın ve yeni bir proje oluşturun (dataset: `production`).
2. Proje ayarlarından **Project ID** değerini kopyalayın.
3. Sanity panelinde **API → CORS origins** bölümüne şu adresleri ekleyin (*Allow credentials* işaretli):
   - `http://localhost:3000`
   - `https://nisaaygun.com`
   - `https://www.nisaaygun.com`
4. Vercel (ve yerel `.env.local`) ortam değişkenlerine ekleyin:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID=<proje-id>`
   - `NEXT_PUBLIC_SANITY_DATASET=production`
5. *(Opsiyonel — anında güncelleme için)* Sanity **API → Webhooks** altında `https://nisaaygun.com/api/revalidate` adresine `POST` webhook'u ekleyin ve `x-sanity-secret` başlığına `SANITY_REVALIDATE_SECRET` ile aynı rastgele anahtarı yazın.

Artık `https://nisaaygun.com/studio` adresinden Türkçe alanlarla **Blog Yazısı**, **Kategori** ve **Site Ayarları** (WhatsApp numarası, iletişim e-postası, Ankara semt bilgisi, çalışma saatleri) yönetilebilir.

---

## 2. İletişim Formu E-posta Gönderimi (Resend + `send.nisaaygun.com`)

Yeni bir alan adı satın almanıza gerek yoktur; `send.nisaaygun.com` mevcut alan adınızın ücretsiz alt alan adıdır.

1. [resend.com](https://resend.com) üzerinden ücretsiz hesap açın.
2. **Domains → Add Domain** bölümüne `send.nisaaygun.com` yazın.
3. Resend'in verdiği **SPF / DKIM (TXT/MX-for-subdomain)** kayıtlarını Google Workspace alan adı DNS panelinize ekleyin. *(Bu kayıtlar yalnızca `send` alt alan adına aittir; ana `nisaaygun.com` Google Workspace MX e-posta kayıtlarınızı kesinlikle etkilemez.)*
4. Doğrulama tamamlandığında bir API Key üretin ve Vercel ortam değişkenlerine ekleyin:
   - `RESEND_API_KEY=re_...`
   - `CONTACT_FROM_EMAIL=nisaaygun.com <iletisim@send.nisaaygun.com>`
   - `CONTACT_TO_EMAIL=iletisim@nisaaygun.com` *(veya aktif Google Workspace adresiniz)*

---

## 3. Vercel Yayını ve Google Workspace DNS Bağlantısı

1. Projeyi GitHub'a yükleyin ve [vercel.com](https://vercel.com) üzerinden **Hobby (Ücretsiz)** planda içe aktarın.
2. Yukarıdaki ortam değişkenlerini Vercel **Project Settings → Environment Variables** bölümüne girin ve yayınlayın.
3. Vercel **Project Settings → Domains** ekranından `nisaaygun.com` ve `www.nisaaygun.com` ekleyin.
4. Google Workspace alan adı DNS sağlayıcınızda (Squarespace Domains / Cloudflare / Google DNS):
   - **Mevcut Google Workspace `MX` kayıtlarına dokunmayın.**
   - Vercel'in verdiği `A` kaydını (`@` → `76.76.21.21` veya Vercel ekranında gösterilen IP) ve `CNAME` kaydını (`www` → `cname.vercel-dns.com`) ekleyin.
5. SSL sertifikası birkaç dakika içinde otomatik aktif olur.

### İleride Vercel Pro'ya Geçiş
Siteden aktif danışan akışı başladığında Vercel panelinde **Settings → Billing** ekranından tek tıkla **Pro** plana geçebilirsiniz. Kod, alan adı, DNS veya Sanity tarafında hiçbir değişiklik gerekmez ve kesinti yaşanmaz.

---

## 4. Google Search Console ve Çerezsiz Analitik (KVKK Dostu)

1. **Google Search Console:**
   - [search.google.com/search-console](https://search.google.com/search-console) üzerinden `https://nisaaygun.com` mülkünü ekleyin.
   - **HTML etiketi** doğrulama yöntemindeki `content="..."` kodunu kopyalayıp Vercel ortam değişkenlerine `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` olarak ekleyin (veya Google Workspace DNS üzerinden doğrudan TXT kaydıyla doğrulayın).
   - Doğrulama sonrası **Site Haritaları (Sitemaps)** bölümüne `https://nisaaygun.com/sitemap.xml` adresini gönderin.
2. **Vercel Analytics (Çerezsiz Ziyaretçi & Dönüşüm Ölçümü):**
   - Vercel projenizde **Analytics → Enable** butonuna tıklamanız yeterlidir; `@vercel/analytics` koda entegredir.
   - Çerez kullanmaz, kişisel veri (PII) toplamaz ve yalnızca anonim sayfa görüntülemeleri ile `whatsapp_click` / `contact_form_submitted` (görüşme tercihi bazında) dönüşüm sayılarını gösterir.

