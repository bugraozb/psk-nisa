import React from 'react';
import { PortableText, type PortableTextComponents } from '@portabletext/react';
import type { PortableTextBlock } from '@/lib/reading-time';

const components: PortableTextComponents = {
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
