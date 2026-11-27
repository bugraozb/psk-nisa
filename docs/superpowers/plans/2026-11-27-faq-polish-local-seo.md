# nisaaygun.com — SSS, Tamamlayıcı Detaylar ve Yerel SEO Planı

**Goal:** Sitenin dönüşümünü ve Google görünürlüğünü artırmak için Sık Sorulan Sorular (`FAQPage` JSON-LD), özel `NA` favicon, Türkçe 404 sayfası, sakin yüzen WhatsApp kısayolu ve Ankara semt bazlı yerel SEO güncellemelerini sırayla eklemek.

**Tech Stack:** Next.js 15 (App Router), TypeScript, Tailwind CSS v4, `motion/react`, Vitest + Testing Library.

## Global Constraints
- Ücret/fiyat bilgisi hiçbir soruda veya bileşende yer almaz.
- Tüm renkler `src/styles/tokens.css` token'larından beslenir ve WCAG AA kontrast (≥ 4.5:1) korunur.
- `prefers-reduced-motion: reduce` ve klavye erişilebilirliği korunur.
- WhatsApp numarası henüz girilmemişse yüzen kısayol kırık `wa.me` yerine güvenli biçimde `/iletisim` sayfasına yönlenir.

---

### Task 1: Sık Sorulan Sorular (SSS) ve `FAQPage` JSON-LD

**Files:**
- Create: `src/content/faq.ts`, `src/components/home/FaqSection.tsx`
- Modify: `src/lib/seo.ts`, `src/app/page.tsx`
- Test: `tests/faq-and-polish.test.tsx`

- [ ] **Step 1:** `tests/faq-and-polish.test.tsx` içinde `buildFaqJsonLd` ve `FaqSection` için başarısız testi yaz (6 gerçek soru, ücret kelimesi yok, geçerli `FAQPage` JSON-LD).
- [ ] **Step 2:** `npx vitest run tests/faq-and-polish.test.tsx` çalıştır ve FAIL olduğunu doğrula.
- [ ] **Step 3:** `src/content/faq.ts` (BDT nasıl işler, online vs yüz yüze, ilk değerlendirme seansı, gizlilik, seans sıklığı/erteleme, kime yönelik) + `buildFaqJsonLd` (`src/lib/seo.ts`) + `FaqSection.tsx` (`TactileDisclosure` ile) + `src/app/page.tsx` entegrasyonu.
- [ ] **Step 4:** Testi çalıştır ve PASS olduğunu doğrula.

---

### Task 2: `NA` Favicon, Türkçe 404 Sayfası ve Sakin WhatsApp Yüzen Kısayolu

**Files:**
- Create: `src/app/icon.svg`, `src/app/not-found.tsx`, `src/components/layout/FloatingWhatsAppButton.tsx`
- Modify: `src/components/layout/SiteShell.tsx`, `src/app/layout.tsx`, `src/lib/whatsapp.ts`
- Test: `tests/faq-and-polish.test.tsx`

- [ ] **Step 1:** `tests/faq-and-polish.test.tsx` içine Türkçe 404, `FloatingWhatsAppButton` (numarasız → `/iletisim`, numaralı → `wa.me`) ve 10 haneli TR numara (`532xxxxxxx` → `90532xxxxxxx`) testlerini ekle.
- [ ] **Step 2:** Testi çalıştır ve FAIL olduğunu doğrula.
- [ ] **Step 3:** `#480902` / `#E6D1A4` `src/app/icon.svg` monogramı, `src/app/not-found.tsx`, `FloatingWhatsAppButton.tsx` (`/studio` dışında görünür, sakin hover), `SiteShell.tsx` / `layout.tsx` bağlantısı ve `whatsapp.ts` 10-hane/`0090` düzeltmesini uygula.
- [ ] **Step 4:** Testi çalıştır ve PASS olduğunu doğrula.

---

### Task 3: Ankara Semt Yerel SEO & WhatsApp Numarası Entegrasyonu

**Files:**
- Modify: `src/sanity/queries.ts`, `src/app/hakkimda/page.tsx`, `src/app/calisma-alanlari/page.tsx`, `src/app/yazilar/page.tsx`, `src/app/iletisim/page.tsx`
- Test: `npx vitest run`, `npx tsc --noEmit`, `sloplint.mjs`

- [ ] **Step 1:** Kullanıcıdan alınan Ankara semt bilgisi (örn. Çankaya) ve WhatsApp numarasını `DEFAULT_SETTINGS` / `siteSettings` içine işle (henüz paylaşılmadıysa semt ve numara için temiz env + Sanity önceliğini doğrula).
- [ ] **Step 2:** Alt sayfalara (`/hakkimda`, `/calisma-alanlari`, `/yazilar`, `/iletisim`) rota bazlı OpenGraph başlık/URL ve Ankara yerel SEO ifadelerini ekle.
- [ ] **Step 3:** Tüm test suite'i (`npx vitest run`), TypeScript (`npx tsc --noEmit`) ve Hallmark `sloplint` doğrulamasını çalıştır.
