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

  it('includes Hallmark stamp on line 1 and all 5 contemporary botanical palette hexes', () => {
    expect(css.split('\n')[0]).toMatch(/^\/\* Hallmark:/);
    for (const hex of ['#0F1D18', '#2D5A47', '#E7ECE7', '#D6B25E', '#B5481B']) {
      expect(css.toUpperCase()).toContain(hex);
    }
  });

  it('meets WCAG AA contrast on all core botanical text/surface pairs', () => {
    expect(contrastRatio('#13221C', '#F7F5F0')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#44564E', '#F7F5F0')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#F7F5F0', '#0F1D18')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#CBD8D1', '#0F1D18')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#0F1D18', '#D6B25E')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#F7F5F0', '#B5481B')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#933813', '#E7ECE7')).toBeGreaterThanOrEqual(4.5);
  });

  it('uses WCAG AA compliant deep terracotta link color on sage surface in ApproachSection', () => {
    const approach = readFileSync(
      resolve(process.cwd(), 'src/components/home/ApproachSection.tsx'),
      'utf8'
    );
    expect(approach).toContain('var(--accent-primary-hover)');
    expect(approach).not.toContain('var(--accent-primary)');
  });
});
