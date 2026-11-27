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
