'use client';

import React, { useState } from 'react';

interface SharePostButtonProps {
  title: string;
  url: string;
}

export function SharePostButton({ title, url }: SharePostButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  const whatsappShare = `https://wa.me/?text=${encodeURIComponent(`${title} — ${url}`)}`;

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex min-h-[40px] items-center rounded-lg border px-4 py-2 text-xs font-semibold transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98]"
        style={{
          borderColor: 'var(--border-strong)',
          backgroundColor: 'var(--surface-card)',
          color: 'var(--text-heading)',
        }}
      >
        {copied ? 'Bağlantı kopyalandı' : 'Bağlantıyı kopyala'}
      </button>
      <a
        href={whatsappShare}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[40px] items-center rounded-lg border px-4 py-2 text-xs font-semibold transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98]"
        style={{
          borderColor: 'var(--border-strong)',
          backgroundColor: 'var(--surface-subtle)',
          color: 'var(--text-heading)',
        }}
      >
        WhatsApp&apos;ta paylaş
      </a>
    </div>
  );
}
