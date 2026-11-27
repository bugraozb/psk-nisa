import React from 'react';
import { PortableText, type PortableTextComponents } from '@portabletext/react';
import type { PortableTextBlock } from '@/lib/reading-time';

export function isSafeHref(href?: string | null): boolean {
  if (!href) return false;
  const trimmed = href.trim();
  if (trimmed.startsWith('/') || trimmed.startsWith('#')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' || parsed.protocol === 'mailto:';
  } catch {
    return false;
  }
}

const components: PortableTextComponents = {
  marks: {
    link: ({ value, children }) => {
      const href = typeof value?.href === 'string' ? value.href : '';
      if (!isSafeHref(href)) {
        return <span>{children}</span>;
      }
      const isExternal = href.startsWith('http://') || href.startsWith('https://');
      return (
        <a
          href={href}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          className="underline underline-offset-4 hover:decoration-2"
          style={{ color: 'var(--accent-primary-hover)' }}
        >
          {children}
        </a>
      );
    },
  },
  block: {
    normal: ({ children }) => (
      <p className="mt-5 text-[1.0625rem] leading-[1.8]" style={{ color: 'var(--text-primary)' }}>
        {children}
      </p>
    ),
    h2: ({ children }) => (
      <h2 className="mt-10 text-2xl font-medium leading-snug md:text-3xl">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-8 text-xl font-medium leading-snug md:text-2xl">{children}</h3>
    ),
    blockquote: ({ children }) => (
      <blockquote
        className="my-7 border-l-2 pl-5 italic"
        style={{
          borderColor: 'var(--accent-olive)',
          color: 'var(--text-secondary)',
        }}
      >
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="mt-4 list-disc space-y-2 pl-6 text-[1.0625rem] leading-[1.75]">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="mt-4 list-decimal space-y-2 pl-6 text-[1.0625rem] leading-[1.75]">
        {children}
      </ol>
    ),
  },
};

export function PortableTextRenderer({ value }: { value: PortableTextBlock[] }) {
  return <PortableText value={value} components={components} />;
}
