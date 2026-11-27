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
    expect(css.split('\n')[0]).toMatch(/^\/\* Hallmark:/);
    for (const hex of ['#480902', '#937B25', '#E6D1A4', '#E1A93C', '#B54B11']) {
      expect(css.toUpperCase()).toContain(hex);
    }
  });

  it('meets WCAG AA contrast on all core text/surface pairs', () => {
    expect(contrastRatio('#2B0804', '#FAF6EE')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#5F433B', '#FAF6EE')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#FAF6EE', '#480902')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#FAF6EE', '#B54B11')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#963C0C', '#F3EAD8')).toBeGreaterThanOrEqual(4.5);
  });

  it('uses WCAG AA compliant dark sienna link color on subtle surface in ApproachSection', () => {
    const approach = readFileSync(
      resolve(process.cwd(), 'src/components/home/ApproachSection.tsx'),
      'utf8'
    );
    expect(approach).toContain('var(--accent-primary-hover)');
    expect(approach).not.toContain('var(--accent-primary)');
  });
});
