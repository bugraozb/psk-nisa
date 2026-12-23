import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { buildPracticeJsonLd } from '@/lib/seo';
import HomePage from '@/app/page';
import { BdtPerspectiveSection } from '@/components/home/BdtPerspectiveSection';
import { LiquidAuraCanvas } from '@/components/webgl/LiquidAuraCanvas';

describe('Home page, BDT perspective section, and SEO JSON-LD', () => {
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

  it('switches interactive BDT cognitive perspective tabs smoothly', () => {
    render(<BdtPerspectiveSection />);
    const boundariesTab = screen.getByRole('tab', { name: /İlişkiler ve sınırlar/i });
    fireEvent.click(boundariesTab);
    expect(boundariesTab.getAttribute('aria-selected')).toBe('true');
    expect(screen.getByText(/Hayır dersem karşımdakini kırarım/i)).toBeTruthy();
  });

  it('degrades WebGL aura canvas gracefully in environments without WebGL context', () => {
    const { container: auraContainer } = render(<LiquidAuraCanvas variant="hero" />);
    expect(auraContainer.firstElementChild).toBeTruthy();
  });
});
