export interface PortableTextSpan {
  _type?: string;
  text?: string;
}

export interface PortableTextBlock {
  _type: string;
  _key?: string;
  style?: string;
  listItem?: string;
  children?: PortableTextSpan[];
}

const WORDS_PER_MINUTE = 200;

export function estimateReadingTimeMinutes(input: PortableTextBlock[] | string | undefined): number {
  if (!input) return 1;

  let text = '';
  if (typeof input === 'string') {
    text = input;
  } else {
    text = input
      .map((block) =>
        Array.isArray(block.children)
          ? block.children.map((span) => span.text ?? '').join(' ')
          : ''
      )
      .join(' ');
  }

  const words = text
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}
