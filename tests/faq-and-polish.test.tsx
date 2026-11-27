import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { FAQ_ITEMS } from '@/content/faq';
import { buildFaqJsonLd } from '@/lib/seo';
import { FaqSection } from '@/components/home/FaqSection';
import NotFound from '@/app/not-found';
import { FloatingWhatsAppButton } from '@/components/layout/FloatingWhatsAppButton';
import { buildWhatsAppHref } from '@/lib/whatsapp';
import { getSiteSettings } from '@/sanity/queries';

describe('FAQ, polish, and Çankaya local SEO', () => {
  it('renders FAQ items without pricing and builds valid FAQPage JSON-LD', () => {
    expect(FAQ_ITEMS.length).toBeGreaterThanOrEqual(5);
    const ld = buildFaqJsonLd(FAQ_ITEMS);
    expect(ld['@type']).toBe('FAQPage');
    expect(ld.mainEntity.length).toBe(FAQ_ITEMS.length);

    render(<FaqSection />);
    expect(screen.getByRole('heading', { name: /Sık sorulan sorular/i })).toBeTruthy();
    expect(document.body.textContent).not.toMatch(/₺|\bTL\b|ücret|fiyat/i);
  });

  it('normalizes 10-digit and 0090 Turkish WhatsApp numbers and renders floating CTA', () => {
    expect(buildWhatsAppHref('5439514213').href).toContain('https://wa.me/905439514213');
    expect(buildWhatsAppHref('0090 543 951 4213').href).toContain('https://wa.me/905439514213');
    expect(buildWhatsAppHref('0543 951 4213').href).toContain('https://wa.me/905439514213');

    const { unmount } = render(<FloatingWhatsAppButton whatsappNumber="0543 951 4213" />);
    const liveLink = screen.getByRole('link', { name: /WhatsApp/i });
    expect(liveLink.getAttribute('href')).toContain('https://wa.me/905439514213');
    unmount();

    render(<FloatingWhatsAppButton whatsappNumber={null} />);
    const fallbackLink = screen.getByRole('link', { name: /WhatsApp/i });
    expect(fallbackLink.getAttribute('href')).toBe('/iletisim');
  });

  it('renders Turkish 404 page and configures Çankaya + live WhatsApp defaults', async () => {
    render(<NotFound />);
    expect(screen.getByRole('heading', { level: 1 })).toBeTruthy();
    expect(screen.getByRole('link', { name: /Ana sayfaya dön/i }).getAttribute('href')).toBe('/');

    const settings = await getSiteSettings();
    expect(settings.officeDistrict).toContain('Çankaya');
    expect(settings.whatsappNumber).toContain('543');
  });
});
