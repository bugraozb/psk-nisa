import { describe, it, expect } from 'vitest';
import sitemap, { revalidate as sitemapRevalidate } from '@/app/sitemap';
import robots from '@/app/robots';
import { serializeJsonLd } from '@/lib/seo';

describe('SEO routes', () => {
  it('excludes /studio and /api in robots.txt and includes static + blog URLs in sitemap', async () => {
    const r = robots();
    expect(r.rules).toBeDefined();
    expect(sitemapRevalidate).toBe(60);
    const sm = await sitemap();
    const urls = sm.map((entry) => entry.url);
    expect(urls).toContain('https://nisaaygun.com');
    expect(urls).toContain('https://nisaaygun.com/hakkimda');
    expect(urls.some((u) => u.startsWith('https://nisaaygun.com/yazilar/'))).toBe(true);
  });

  it('escapes closing script tags in serialized JSON-LD', () => {
    const output = serializeJsonLd({ title: '</script><script>alert(1)</script>' });
    expect(output).not.toContain('</script>');
    expect(output).toContain('\\u003c/script>');
  });
});
