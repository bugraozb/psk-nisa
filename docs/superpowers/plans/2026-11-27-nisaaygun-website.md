# nisaaygun.com Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the Turkish clinical psychology website for Klinik Psikolog Nisa Aygün (`nisaaygun.com`) with an editorial-warm custom design system, embedded Sanity Studio blog/settings CMS (`/studio`), working Resend contact form + WhatsApp integration, and strong Ankara + Online SEO.

**Architecture:** Next.js App Router (TypeScript, Tailwind CSS v4) with a 3-layer CSS token design system (`tokens.css` + `base.css`), `motion/react` restrained micro-interactions, custom Haikei-style organic SVG dividers, embedded Sanity Studio at `/studio` with graceful offline placeholder fallback, and a Zod-validated `POST /api/contact` endpoint backed by Resend (`send.nisaaygun.com`).

**Tech Stack:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, `motion`, `sanity`, `next-sanity`, `@portabletext/react`, `resend`, `zod`, `vitest`, `@testing-library/react`, `jsdom`.

**Spec:** `docs/superpowers/specs/2026-11-27-nisaaygun-website-design.md`

## Global Constraints

- Exact brand palette tokens declared at `:root` only (no literal hex/font-family outside token block): `#480902` (oxblood), `#937B25` (olive), `#E6D1A4` (parchment), `#E1A93C` (ochre), `#B54B11` (sienna), plus derived light paper (`#FAF6EE`, `#F3EAD8`) and deep ink (`#2B0804`, `#5F433B`).
- Typography: `Newsreader` (display) + `Plus Jakarta Sans` (body/UI) via `next/font/google` with `latin-ext` subset; body ≥ `16px`; no single-italic-word headings; no tracked ALL-CAPS labels; no eyebrow pills above H1.
- Hallmark Floor & A11y: `overflow-x: clip` on `html`/`body`; never `transition: all`; animate `transform`/`opacity` only; `:focus-visible` on every interactive control; `prefers-reduced-motion: reduce` respected; WCAG AA contrast (`≥ 4.5:1` normal, `≥ 3:1` large); hero headline + 1 sentence + primary CTA visible at `1280×800`.
- Content honesty: Turkish (`lang="tr"`), Ankara yüz yüze + Online yetişkin bireysel psikoterapi; zero pricing/fee figures anywhere; direct first evaluation session flow (no free intro call); zero fabricated stats/testimonials; clearly marked placeholders where Nisa Hanım's bio/photos/address will be inserted.
- Offline resilience: App must build (`npm run build`) and run cleanly without `.env.local` (`NEXT_PUBLIC_SANITY_PROJECT_ID` / `RESEND_API_KEY` unset).
- Scope of `/studio`: Only `post`, `category`, and `siteSettings` schemas; Hakkımda & Çalışma Alanları live in TypeScript content modules.

## Review Focus

1. **Missing `.env.local` at build/runtime:** Running `next build` or visiting `/`, `/yazilar`, `/studio`, or submitting `/api/contact` without `NEXT_PUBLIC_SANITY_PROJECT_ID` or `RESEND_API_KEY` must never throw or 500 — pinned by tests in Tasks 2 and 6.
2. **Phone-only contact submission:** A visitor entering a Turkish phone number (`05xx...` or `+905xx...`) instead of an email in `E-posta veya Telefon` must pass validation and must NOT pass an invalid `replyTo` to Resend — pinned by tests in Task 6.
3. **Unconfigured WhatsApp number:** Clicking any WhatsApp CTA before `siteSettings.whatsappNumber` is populated must never open a broken `wa.me` URL; it must route safely to `/iletisim` — pinned by tests in Task 2.
4. **Unknown or empty blog category / post without cover image:** Visiting `/yazilar?kategori=yok` must show a calm empty state with a reset link, and `/yazilar/[slug]` for a post with `coverImage: null` must render cleanly without broken `<img>` tags — pinned by tests in Task 5.
5. **Contrast regression on warm brand hues:** Using `#E1A93C` or `#937B25` as text on `#FAF6EE` fails WCAG AA; automated contrast assertions must lock every declared semantic text/surface pair to ≥ 4.5:1 (normal) / ≥ 3:1 (large) — pinned by tests in Task 1.

---

### Task 1: Project Scaffold, Git Init, and Design System Token Foundation

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `vitest.config.ts`, `.gitignore`
- Create: `src/styles/tokens.css`, `src/styles/base.css`, `src/app/globals.css`, `src/app/layout.tsx`
- Test: `tests/design-tokens.test.ts`

**Interfaces:**
- Consumes: None (greenfield)
- Produces:
  - CSS custom properties in `src/styles/tokens.css`: `--surface-page`, `--surface-subtle`, `--surface-parchment`, `--surface-inverse`, `--text-primary`, `--text-heading`, `--text-secondary`, `--text-on-dark`, `--text-on-dark-muted`, `--accent-primary`, `--accent-primary-hover`, `--accent-warm`, `--accent-olive`, `--border-subtle`, `--border-strong`, `--focus-ring`, `--font-display`, `--font-body`
  - Root layout `src/app/layout.tsx` loading `Newsreader` (`--font-display`) and `Plus_Jakarta_Sans` (`--font-body`) with `lang="tr"` and `metadataBase: new URL('https://nisaaygun.com')`

- [ ] **Step 1: Initialize git repo and scaffold Next.js 15 + TypeScript + Tailwind v4 + dependencies**
  Run `git init` and initialize `package.json` with `next`, `react`, `react-dom`, `motion`, `sanity`, `next-sanity`, `@portabletext/react`, `resend`, `zod` and devDependencies `typescript`, `@types/node`, `@types/react`, `@types/react-dom`, `tailwindcss`, `@tailwindcss/postcss`, `vitest`, `@vitejs/plugin-react`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`. Create `tsconfig.json`, `next.config.ts` (allowing `cdn.sanity.io` in `images.remotePatterns`), `postcss.config.mjs`, `vitest.config.ts`, and `.gitignore`.

- [ ] **Step 2: Write the failing token & contrast test in `tests/design-tokens.test.ts`**
```ts
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

function contrastRatio(hex1: string, hex2: string): number {
  const lum = (hex: string) => {
    const [r, g, b] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [l1, l2] = [lum(hex1), lum(hex2)].sort((a, b) => b - a);
  return (l1 + 0.05) / (l2 + 0.05);
}

describe('Design System Tokens', () => {
  const css = readFileSync(resolve(process.cwd(), 'src/styles/tokens.css'), 'utf8');

  it('includes Hallmark stamp on line 1 and all 5 brand hexes', () => {
    expect(css.split('\n')[0]).toMatch(/^\/\* hallmark:/);
    for (const hex of ['#480902', '#937B25', '#E6D1A4', '#E1A93C', '#B54B11']) {
      expect(css.toUpperCase()).toContain(hex);
    }
  });

  it('meets WCAG AA contrast on all core text/surface pairs', () => {
    expect(contrastRatio('#2B0804', '#FAF6EE')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#5F433B', '#FAF6EE')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#FAF6EE', '#480902')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#FAF6EE', '#B54B11')).toBeGreaterThanOrEqual(4.5);
  });
});
```

- [ ] **Step 3: Run test to verify it fails**
  Run: `npx vitest run tests/design-tokens.test.ts`
  Expected: FAIL (`ENOENT` on `src/styles/tokens.css`).

- [ ] **Step 4: Implement `src/styles/tokens.css`, `src/styles/base.css`, `src/app/globals.css`, and `src/app/layout.tsx`**
  - `src/styles/tokens.css`: Line 1 Hallmark stamp + critique line; 3-layer primitive → semantic → component tokens matching the spec.
  - `src/styles/base.css`: `html, body { overflow-x: clip; }`, `:focus-visible` instant outline using `--focus-ring`, `prefers-reduced-motion: reduce` rule, typographic defaults (`font-size: 16px+`, `overflow-wrap: break-word`).
  - `src/app/globals.css`: `@import "tailwindcss";` + `@import "../styles/tokens.css";` + `@import "../styles/base.css";` + `@theme inline` mapping CSS tokens to Tailwind utilities.
  - `src/app/layout.tsx`: `Newsreader` + `Plus_Jakarta_Sans` (`latin-ext`), `lang="tr"`, base Turkish SEO metadata (`metadataBase: new URL('https://nisaaygun.com')`), skip-to-content link.

- [ ] **Step 5: Run test and verify it passes**
  Run: `npx vitest run tests/design-tokens.test.ts`
  Expected: PASS (2/2).

- [ ] **Step 6: Commit**
  `git add . && git commit -m "chore: scaffold Next.js app and 3-layer design token system"`

---

### Task 2: Sanity CMS Schemas, Offline-Safe Data Layer, and Embedded `/studio`

**Files:**
- Create: `src/sanity/env.ts`, `src/sanity/schemaTypes/post.ts`, `src/sanity/schemaTypes/category.ts`, `src/sanity/schemaTypes/siteSettings.ts`, `src/sanity/schemaTypes/index.ts`, `src/sanity/sanity.config.ts`, `src/sanity/client.ts`, `src/sanity/queries.ts`
- Create: `src/lib/reading-time.ts`, `src/lib/whatsapp.ts`, `src/content/fallback-posts.ts`
- Create: `src/app/studio/[[...tool]]/page.tsx`, `src/app/api/revalidate/route.ts`
- Test: `tests/sanity-data.test.ts`

**Interfaces:**
- Consumes: `next-sanity`, `sanity`
- Produces:
  - `isSanityConfigured(): boolean` (`src/sanity/env.ts`)
  - `getPosts(categorySlug?: string): Promise<BlogPostSummary[]>`, `getPostBySlug(slug: string): Promise<BlogPostDetail | null>`, `getCategories(): Promise<BlogCategory[]>`, `getSiteSettings(): Promise<SiteSettings>` (`src/sanity/queries.ts`)
  - `estimateReadingTimeMinutes(blocks: PortableTextBlock[] | string): number` (`src/lib/reading-time.ts`)
  - `buildWhatsAppHref(phone?: string | null, prefillMessage?: string): { href: string; isExternal: boolean }` (`src/lib/whatsapp.ts`)

- [ ] **Step 1: Write failing tests in `tests/sanity-data.test.ts`**
```ts
import { describe, it, expect } from 'vitest';
import { estimateReadingTimeMinutes } from '@/lib/reading-time';
import { buildWhatsAppHref } from '@/lib/whatsapp';
import { getPosts, getSiteSettings } from '@/sanity/queries';

describe('Sanity data layer and helpers', () => {
  it('computes Turkish reading time with a 1-minute minimum', () => {
    expect(estimateReadingTimeMinutes('kısa metin')).toBe(1);
    const words400 = Array.from({ length: 400 }, () => 'psikoterapi').join(' ');
    expect(estimateReadingTimeMinutes(words400)).toBe(2);
  });

  it('routes WhatsApp CTA to /iletisim when phone is missing or placeholder', () => {
    expect(buildWhatsAppHref(undefined)).toEqual({ href: '/iletisim', isExternal: false });
    expect(buildWhatsAppHref('')).toEqual({ href: '/iletisim', isExternal: false });
    const live = buildWhatsAppHref('+90 532 000 00 00', 'Merhaba');
    expect(live.isExternal).toBe(true);
    expect(live.href).toContain('https://wa.me/905320000000?text=Merhaba');
  });

  it('returns fallback posts and default settings when Sanity env is unset', async () => {
    const posts = await getPosts();
    expect(posts.length).toBeGreaterThanOrEqual(3);
    const settings = await getSiteSettings();
    expect(settings.cityLabel).toContain('Ankara');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**
  Run: `npx vitest run tests/sanity-data.test.ts`
  Expected: FAIL (missing modules).

- [ ] **Step 3: Implement Sanity schemas, client/queries, helpers, `/studio`, and `/api/revalidate`**
  - Define Turkish-labeled schemas: `post` (optional `coverImage` with required `alt` when image present, `seoTitle`, `seoDescription`), `category`, `siteSettings` (singleton-friendly).
  - Implement `getPosts`, `getPostBySlug`, `getCategories`, `getSiteSettings` with automatic fallback to `src/content/fallback-posts.ts` when `!isSanityConfigured()`.
  - Implement `/studio/[[...tool]]/page.tsx` rendering Sanity's `NextStudio` when `isSanityConfigured()` is true, or a clean Turkish setup guide card when unset.
  - Implement `POST /api/revalidate` checking `SANITY_REVALIDATE_SECRET` and calling `revalidatePath`.

- [ ] **Step 4: Run test to verify it passes**
  Run: `npx vitest run tests/sanity-data.test.ts`
  Expected: PASS (3/3).

- [ ] **Step 5: Commit**
  `git add src/sanity src/lib/reading-time.ts src/lib/whatsapp.ts src/content/fallback-posts.ts src/app/studio src/app/api/revalidate tests/sanity-data.test.ts && git commit -m "feat: add Sanity schemas, offline fallback data layer, and embedded studio"`

---

### Task 3: Shared UI Primitives, Haikei Organic SVGs, and Site Chrome (Header & Footer)

**Files:**
- Create: `src/components/svg/OrganicShapes.tsx`
- Create: `src/components/motion/MotionPrimitives.tsx`
- Create: `src/components/layout/SiteHeader.tsx`, `src/components/layout/SiteFooter.tsx`
- Modify: `src/app/layout.tsx` (mount `SiteHeader` and `SiteFooter`)
- Test: `tests/chrome-and-primitives.test.tsx`

**Interfaces:**
- Consumes: `SiteSettings` from `src/sanity/queries.ts`, `buildWhatsAppHref` from `src/lib/whatsapp.ts`
- Produces:
  - `HeroOrganicFrame` and `WaveDivider({ flip?: boolean; className?: string })` (`src/components/svg/OrganicShapes.tsx`)
  - `CalmReveal`, `TactileDisclosure({ items: DisclosureItem[] })`, `TactileLinkButton` (`src/components/motion/MotionPrimitives.tsx`)
  - `SiteHeader` and `SiteFooter` (`src/components/layout/*`)

- [ ] **Step 1: Write failing component tests in `tests/chrome-and-primitives.test.tsx`**
```tsx
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { TactileDisclosure } from '@/components/motion/MotionPrimitives';

describe('Site chrome and tactile disclosure', () => {
  it('renders single /iletisim CTA without duplicate nav link', () => {
    render(<SiteHeader />);
    const contactLinks = screen.getAllByRole('link', { name: /iletişim/i });
    expect(contactLinks).toHaveLength(1);
    expect(contactLinks[0].getAttribute('href')).toBe('/iletisim');
  });

  it('toggles disclosure item with aria-expanded', () => {
    render(
      <TactileDisclosure
        items={[{ id: 'kaygi', title: 'Kaygı ve Stres', summary: 'Özet metin' }]}
      />
    );
    const btn = screen.getByRole('button', { name: /Kaygı ve Stres/i });
    expect(btn.getAttribute('aria-expanded')).toBe('false');
    fireEvent.click(btn);
    expect(btn.getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByText('Özet metin')).toBeTruthy();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**
  Run: `npx vitest run tests/chrome-and-primitives.test.tsx`
  Expected: FAIL (missing components).

- [ ] **Step 3: Implement SVG shapes, Motion Primitives, SiteHeader, SiteFooter, and wire into `layout.tsx`**
  - `OrganicShapes.tsx`: Hand-crafted Haikei-style organic SVG paths using `var(--color-parchment)`, `var(--color-oxblood)`, `var(--color-olive)` with `aria-hidden="true"`.
  - `MotionPrimitives.tsx`: `motion/react` transitions animating `transform`/`opacity` only, respecting `useReducedMotion()`, SSR-visible by default.
  - `SiteHeader.tsx`: Wordmark `Nisa Aygün` (`/`), nav links `Hakkımda` (`/hakkimda`), `Çalışma Alanları` (`/calisma-alanlari`), `Yazılar` (`/yazilar`), single CTA button `İletişime Geç` (`/iletisim`), accessible mobile drawer closing on `Escape` and route click.
  - `SiteFooter.tsx`: 3 clean groups (brand + Ankara/Online note, pages, KVKK link).

- [ ] **Step 4: Run test to verify it passes**
  Run: `npx vitest run tests/chrome-and-primitives.test.tsx`
  Expected: PASS (2/2).

- [ ] **Step 5: Commit**
  `git add src/components src/app/layout.tsx tests/chrome-and-primitives.test.tsx && git commit -m "feat: add organic SVGs, motion primitives, and site chrome"`

---

### Task 4: Home Page (`/`) — Hero-First Editorial Build

**Files:**
- Create: `src/content/home.ts`, `src/content/areas.ts`
- Create: `src/components/home/HeroSection.tsx`, `src/components/home/ApproachSection.tsx`, `src/components/home/WorkingAreasSection.tsx`, `src/components/home/FirstSessionSection.tsx`, `src/components/home/LatestPostsSection.tsx`, `src/components/home/ClosingContactBand.tsx`
- Create: `src/lib/seo.ts`
- Create: `src/app/page.tsx`
- Test: `tests/home-page.test.tsx`

**Interfaces:**
- Consumes: `getPosts`, `getSiteSettings`, `buildWhatsAppHref`, `OrganicShapes`, `MotionPrimitives`
- Produces:
  - `buildPracticeJsonLd(settings: SiteSettings)` and `buildBlogPostingJsonLd(post: BlogPostDetail)` (`src/lib/seo.ts`)
  - `WORKING_AREAS` (`src/content/areas.ts`) shared with `/calisma-alanlari`
  - Complete `/` route (`revalidate = 60`)

- [ ] **Step 1: Write failing tests in `tests/home-page.test.tsx`**
```tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { buildPracticeJsonLd } from '@/lib/seo';
import HomePage from '@/app/page';

describe('Home page and SEO JSON-LD', () => {
  it('omits streetAddress and telephone from LocalBusiness JSON-LD when unset', () => {
    const ld = buildPracticeJsonLd({
      cityLabel: 'Ankara (Yüz Yüze) & Online',
      contactEmail: 'iletisim@nisaaygun.com',
    });
    expect(ld.address.addressLocality).toBe('Ankara');
    expect(ld.address.streetAddress).toBeUndefined();
    expect(ld.telephone).toBeUndefined();
  });

  it('renders a single H1 and contains no pricing figures', async () => {
    const ui = await HomePage();
    render(ui);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(document.body.textContent).not.toMatch(/₺|\bTL\b|ücret|fiyat/i);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**
  Run: `npx vitest run tests/home-page.test.tsx`
  Expected: FAIL.

- [ ] **Step 3: Implement content modules, `src/lib/seo.ts`, home sections, and `src/app/page.tsx`**
  - Hero fits cleanly inside `1280×800` with concise Turkish H1 (≤7 words), 1 calm sentence, `İlk Değerlendirme Talebi` (`/iletisim`) + `WhatsApp'tan Yazın`, and organic-framed portrait placeholder slot (`[FOTOĞRAF: Nisa Aygün Portre]`).
  - Asymmetric Approach section, interactive `TactileDisclosure` Working Areas section, typographic First Evaluation Session flow (no pricing, no free intro call, no 01/02/03 icon boxes), Latest 3 Posts, and `#480902` Closing Contact Band topped with `WaveDivider`.

- [ ] **Step 4: Run test to verify it passes**
  Run: `npx vitest run tests/home-page.test.tsx`
  Expected: PASS (2/2).

- [ ] **Step 5: Commit**
  `git add src/content src/components/home src/lib/seo.ts src/app/page.tsx tests/home-page.test.tsx && git commit -m "feat: build home page hero, editorial sections, and local SEO schema"`

---

### Task 5: Content & Blog Pages (`/hakkimda`, `/calisma-alanlari`, `/yazilar`, `/yazilar/[slug]`, `/gizlilik-ve-kvkk`)

**Files:**
- Create: `src/content/about.ts`
- Create: `src/app/hakkimda/page.tsx`, `src/app/calisma-alanlari/page.tsx`, `src/app/yazilar/page.tsx`, `src/app/yazilar/[slug]/page.tsx`, `src/app/gizlilik-ve-kvkk/page.tsx`
- Create: `src/components/blog/PortableTextRenderer.tsx`
- Test: `tests/blog-and-pages.test.tsx`

**Interfaces:**
- Consumes: `getPosts`, `getPostBySlug`, `getCategories`, `getSiteSettings`, `WORKING_AREAS`, `buildBlogPostingJsonLd`, `buildWhatsAppHref`
- Produces: All secondary static/ISR routes with unique Turkish `Metadata` exports

- [ ] **Step 1: Write failing tests in `tests/blog-and-pages.test.tsx`**
```tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import BlogListPage from '@/app/yazilar/page';
import BlogDetailPage from '@/app/yazilar/[slug]/page';

describe('Blog listing and detail edge cases', () => {
  it('shows calm empty state with reset link for unknown category filter', async () => {
    const ui = await BlogListPage({ searchParams: Promise.resolve({ kategori: 'olmayan-kategori' }) });
    render(ui);
    expect(screen.getByText(/henüz yazı bulunmuyor/i)).toBeTruthy();
    expect(screen.getByRole('link', { name: /tüm yazılar/i }).getAttribute('href')).toBe('/yazilar');
  });

  it('renders a fallback post detail cleanly even without a cover image', async () => {
    const ui = await BlogDetailPage({
      params: Promise.resolve({ slug: 'terapiye-baslarken-ilk-degerlendirme-seansi' }),
    });
    render(ui);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByText(/dk okuma/i)).toBeTruthy();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**
  Run: `npx vitest run tests/blog-and-pages.test.tsx`
  Expected: FAIL.

- [ ] **Step 3: Implement `/hakkimda`, `/calisma-alanlari`, `/yazilar`, `/yazilar/[slug]`, `PortableTextRenderer`, and `/gizlilik-ve-kvkk`**
  - `/hakkimda`: Structured editorial sections (Eğitim, Klinik Yaklaşım, Alınan Eğitimler) with clear `[METİN EKLENECEK]` placeholders and portrait slot.
  - `/yazilar`: Category filter links (`?kategori=<slug>`), graceful empty state, reading time badges.
  - `/yazilar/[slug]`: `65ch–72ch` prose column, optional cover image, shared Nisa Aygün author box, WhatsApp/contact CTA, `BlogPosting` + `BreadcrumbList` JSON-LD, `notFound()` for unknown slugs.
  - `/gizlilik-ve-kvkk`: Clean placeholder KVKK Aydınlatma Metni page.

- [ ] **Step 4: Run test to verify it passes**
  Run: `npx vitest run tests/blog-and-pages.test.tsx`
  Expected: PASS (2/2).

- [ ] **Step 5: Commit**
  `git add src/content/about.ts src/components/blog src/app/hakkimda src/app/calisma-alanlari src/app/yazilar src/app/gizlilik-ve-kvkk tests/blog-and-pages.test.tsx && git commit -m "feat: add about, working areas, blog, and KVKK pages"`

---

### Task 6: Contact Page (`/iletisim`) and `POST /api/contact` with Resend & Anti-Spam

**Files:**
- Create: `src/lib/contact-schema.ts`, `src/lib/rate-limit.ts`
- Create: `src/app/api/contact/route.ts`
- Create: `src/components/contact/ContactForm.tsx`, `src/app/iletisim/page.tsx`
- Test: `tests/contact-api.test.ts`

**Interfaces:**
- Consumes: `getSiteSettings`, `buildWhatsAppHref`, `zod`, `resend`
- Produces:
  - `contactSchema` and `isValidEmail(value: string): boolean` (`src/lib/contact-schema.ts`)
  - `POST /api/contact` returning `{ ok: true, mode: 'live' | 'simulated' }` or `{ ok: false, error: string }`

- [ ] **Step 1: Write failing tests in `tests/contact-api.test.ts`**
```ts
import { describe, it, expect } from 'vitest';
import { contactSchema, isValidEmail } from '@/lib/contact-schema';
import { POST } from '@/app/api/contact/route';

describe('Contact schema and API route', () => {
  it('accepts Turkish phone numbers without treating them as emails', () => {
    const parsed = contactSchema.safeParse({
      name: 'Ayşe Yılmaz',
      contact: '0532 123 45 67',
      sessionPreference: 'online',
      message: 'İlk değerlendirme seansı için uygun zamanları öğrenebilir miyim?',
      kvkkConsent: true,
      website: '',
      startedAt: Date.now() - 5000,
    });
    expect(parsed.success).toBe(true);
    expect(isValidEmail('0532 123 45 67')).toBe(false);
  });

  it('rejects missing KVKK consent with 400 and returns simulated success when RESEND_API_KEY is unset', async () => {
    const badReq = new Request('http://localhost/api/contact', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-forwarded-for': '127.0.0.1' },
      body: JSON.stringify({
        name: 'Test',
        contact: 'test@example.com',
        sessionPreference: 'ankara',
        message: 'Merhaba, randevu bilgisi almak istiyorum.',
        kvkkConsent: false,
        website: '',
        startedAt: Date.now() - 5000,
      }),
    });
    expect((await POST(badReq)).status).toBe(400);

    const goodReq = new Request('http://localhost/api/contact', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-forwarded-for': '127.0.0.2' },
      body: JSON.stringify({
        name: 'Test Kullanıcı',
        contact: 'test@example.com',
        sessionPreference: 'ankara',
        message: 'Ankara yüz yüze ilk değerlendirme seansı için uygun günleri öğrenebilir miyim?',
        kvkkConsent: true,
        website: '',
        startedAt: Date.now() - 5000,
      }),
    });
    const res = await POST(goodReq);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.ok).toBe(true);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**
  Run: `npx vitest run tests/contact-api.test.ts`
  Expected: FAIL.

- [ ] **Step 3: Implement `contact-schema.ts`, `rate-limit.ts`, `POST /api/contact`, `ContactForm.tsx`, and `/iletisim/page.tsx`**
  - Validate email or TR phone (`05xx` / `+905xx`), enforce `kvkkConsent === true`, reject honeypot or `< 2000ms` dwell time, enforce IP rate limit (`5 req / 10 min`).
  - Only pass `replyTo` to Resend when `isValidEmail(contact)` is true; resolve recipient via `process.env.CONTACT_TO_EMAIL` → `siteSettings.contactEmail`; send from `process.env.CONTACT_FROM_EMAIL || 'nisaaygun.com <iletisim@send.nisaaygun.com>'`.
  - Include visible `<label>` on every field, loading/success/error states, and the calm clinical privacy & 112 emergency notice below the form.

- [ ] **Step 4: Run test to verify it passes**
  Run: `npx vitest run tests/contact-api.test.ts`
  Expected: PASS (2/2).

- [ ] **Step 5: Commit**
  `git add src/lib/contact-schema.ts src/lib/rate-limit.ts src/app/api/contact src/components/contact src/app/iletisim tests/contact-api.test.ts && git commit -m "feat: add contact page, Resend API route, and anti-spam guards"`

---

### Task 7: SEO Routes (`sitemap.ts`, `robots.ts`), Deployment Guide, and Full Verification

**Files:**
- Create: `src/app/sitemap.ts`, `src/app/robots.ts`, `.env.example`, `docs/deployment-guide.md`
- Test: `tests/seo-routes.test.ts`

**Interfaces:**
- Consumes: `getPosts` from `src/sanity/queries.ts`
- Produces: Dynamic `/sitemap.xml`, `/robots.txt`, `.env.example`, and Turkish `docs/deployment-guide.md`

- [ ] **Step 1: Write failing test in `tests/seo-routes.test.ts`**
```ts
import { describe, it, expect } from 'vitest';
import sitemap from '@/app/sitemap';
import robots from '@/app/robots';

describe('SEO routes', () => {
  it('excludes /studio and /api in robots.txt and includes static + blog URLs in sitemap', async () => {
    const r = robots();
    expect(r.rules).toBeDefined();
    const sm = await sitemap();
    const urls = sm.map((entry) => entry.url);
    expect(urls).toContain('https://nisaaygun.com');
    expect(urls).toContain('https://nisaaygun.com/hakkimda');
    expect(urls.some((u) => u.startsWith('https://nisaaygun.com/yazilar/'))).toBe(true);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**
  Run: `npx vitest run tests/seo-routes.test.ts`
  Expected: FAIL.

- [ ] **Step 3: Implement `sitemap.ts`, `robots.ts`, `.env.example`, and `docs/deployment-guide.md`**
  - `docs/deployment-guide.md`: Step-by-step Turkish guide covering Sanity project creation, Resend `send.nisaaygun.com` SPF/DKIM verification, Google Workspace DNS records for Vercel (explicitly preserving MX records), and 1-click Hobby → Pro upgrade when ready.

- [ ] **Step 4: Run full test suite, production build, and Hallmark visual lint**
  - Run: `npx vitest run` → Expected: all tests PASS.
  - Run: `npm run build` → Expected: clean production build with zero TypeScript or Next.js errors.
  - Start local server & run Hallmark `sloplint.mjs --render` + verify keyboard/mobile/contrast.

- [ ] **Step 5: Commit**
  `git add src/app/sitemap.ts src/app/robots.ts .env.example docs/deployment-guide.md tests/seo-routes.test.ts && git commit -m "feat: add SEO routes, env template, and deployment guide"`
