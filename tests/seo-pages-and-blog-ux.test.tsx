import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { extractHeadingsFromPortableText, slugifyTurkish } from '@/lib/toc';
import WorkingAreaDetailPage from '@/app/calisma-alanlari/[slug]/page';
import CankayaBdtPage from '@/app/cankaya-bdt-terapisi/page';
import OnlineTherapyPage from '@/app/online-psikoterapi/page';
import BlogListPage from '@/app/yazilar/page';
import sitemap from '@/app/sitemap';

describe('SEO landing pages and blog UX upgrades', () => {
  it('slugifies Turkish headings and extracts H2/H3 table of contents', () => {
    expect(slugifyTurkish('İlk Görüşmeye Hazırlanmak Gerekiyor mu?')).toBe(
      'ilk-gorusmeye-hazirlanmak-gerekiyor-mu'
    );

    const toc = extractHeadingsFromPortableText([
      { _type: 'block', style: 'h2', children: [{ text: 'İlk görüşme' }] },
      { _type: 'block', style: 'normal', children: [{ text: 'Paragraf' }] },
      { _type: 'block', style: 'h3', children: [{ text: 'Çankaya ve online' }] },
    ]);
    expect(toc).toEqual([
      { id: 'ilk-gorusme', text: 'İlk görüşme', level: 2 },
      { id: 'cankaya-ve-online', text: 'Çankaya ve online', level: 3 },
    ]);
  });

  it('renders working area detail, Çankaya BDT, and Online therapy pages without pricing', async () => {
    const areaUi = await WorkingAreaDetailPage({
      params: Promise.resolve({ slug: 'kaygi-ve-stres' }),
    });
    const { unmount } = render(areaUi);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(document.body.textContent).not.toMatch(/₺|\bTL\b|ücret|fiyat/i);
    unmount();

    const bdtUi = await CankayaBdtPage();
    const bdtView = render(bdtUi);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(document.body.textContent).toMatch(/Bilişsel Davranışçı Terapi/i);
    bdtView.unmount();

    const onlineUi = await OnlineTherapyPage();
    render(onlineUi);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(document.body.textContent).toMatch(/Online/i);
  });

  it('filters blog posts by search query ?q= and includes SEO landing pages in sitemap', async () => {
    const filteredUi = await BlogListPage({
      searchParams: Promise.resolve({ q: 'kaygı' }),
    });
    render(filteredUi);
    expect(screen.getByText(/Kaygı ve Panik Atak Anlarında/i)).toBeTruthy();

    const sm = await sitemap();
    const urls = sm.map((entry) => entry.url);
    expect(urls).toContain('https://nisaaygun.com/cankaya-bdt-terapisi');
    expect(urls).toContain('https://nisaaygun.com/online-psikoterapi');
    expect(urls).toContain('https://nisaaygun.com/calisma-alanlari/kaygi-ve-stres');
  });
});
