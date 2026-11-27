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
