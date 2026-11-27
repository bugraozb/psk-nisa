import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { TactileDisclosure } from '@/components/motion/MotionPrimitives';

describe('Site chrome and tactile disclosure', () => {
  it('renders single /iletisim CTA without duplicate nav link and closes mobile drawer on Escape', () => {
    render(<SiteHeader />);
    const contactLinks = screen.getAllByRole('link', { name: /[İi]letişim/ });
    expect(contactLinks).toHaveLength(1);
    expect(contactLinks[0].getAttribute('href')).toBe('/iletisim');

    const menuButton = screen.getByRole('button', { name: /Menüyü aç/i });
    fireEvent.click(menuButton);
    expect(menuButton.getAttribute('aria-expanded')).toBe('true');
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(menuButton.getAttribute('aria-expanded')).toBe('false');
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
