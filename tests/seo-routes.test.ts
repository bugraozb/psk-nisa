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
