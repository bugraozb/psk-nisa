import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import BlogListPage from '@/app/yazilar/page';
import BlogDetailPage from '@/app/yazilar/[slug]/page';
import { isSafeHref } from '@/components/blog/PortableTextRenderer';
import { ContactForm } from '@/components/contact/ContactForm';

describe('Blog listing and detail edge cases', () => {
  it('shows calm empty state with reset link for unknown category filter', async () => {
    const ui = await BlogListPage({
      searchParams: Promise.resolve({ kategori: 'olmayan-kategori' }),
    });
    render(ui);
    expect(screen.getByText(/henüz yazı bulunmuyor/i)).toBeTruthy();
    const resetLinks = screen.getAllByRole('link', { name: /tüm yazılar/i });
    expect(resetLinks.length).toBeGreaterThanOrEqual(1);
    expect(resetLinks.every((el) => el.getAttribute('href') === '/yazilar')).toBe(true);
  });

  it('renders a fallback post detail cleanly even without a cover image', async () => {
    const ui = await BlogDetailPage({
      params: Promise.resolve({ slug: 'terapiye-baslarken-ilk-degerlendirme-seansi' }),
    });
    render(ui);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getAllByText(/dk okuma/i).length).toBeGreaterThanOrEqual(1);
  });

  it('blocks javascript: links in PortableText and keeps KVKK link outside checkbox label', () => {
    expect(isSafeHref('javascript:alert(1)')).toBe(false);
    expect(isSafeHref('https://nisaaygun.com/hakkimda')).toBe(true);
    expect(isSafeHref('/iletisim')).toBe(true);

    const { container } = render(<ContactForm />);
    const kvkkLink = container.querySelector('a[href="/gizlilik-ve-kvkk"]');
    expect(kvkkLink).toBeTruthy();
    expect(kvkkLink?.closest('label')).toBeNull();
  });
});
