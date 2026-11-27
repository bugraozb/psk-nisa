import type { PortableTextBlock } from '@/lib/reading-time';

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

const TURKISH_CHAR_MAP: Record<string, string> = {
  ç: 'c',
  Ç: 'c',
  ğ: 'g',
  Ğ: 'g',
  ı: 'i',
  İ: 'i',
  I: 'i',
  ö: 'o',
  Ö: 'o',
  ş: 's',
  Ş: 's',
  ü: 'u',
  Ü: 'u',
};

export function slugifyTurkish(input: string): string {
  const mapped = input
    .split('')
    .map((ch) => TURKISH_CHAR_MAP[ch] ?? ch)
    .join('');

  return mapped
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function extractHeadingsFromPortableText(blocks?: PortableTextBlock[]): TocHeading[] {
  if (!Array.isArray(blocks)) return [];

  const counts = new Map<string, number>();
  const headings: TocHeading[] = [];

  for (const block of blocks) {
    if (block._type !== 'block') continue;
    if (block.style !== 'h2' && block.style !== 'h3') continue;

    const text = (block.children ?? [])
      .map((span) => span.text ?? '')
      .join('')
      .trim();

    if (!text) continue;

    const baseId = slugifyTurkish(text) || 'bolum';
    const seen = counts.get(baseId) ?? 0;
    counts.set(baseId, seen + 1);
    const id = seen === 0 ? baseId : `${baseId}-${seen + 1}`;

    headings.push({
      id,
      text,
      level: block.style === 'h2' ? 2 : 3,
    });
  }

  return headings;
}
