'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { buildWhatsAppHref } from '@/lib/whatsapp';
import { trackEvent } from '@/lib/analytics';

interface FloatingWhatsAppButtonProps {
  whatsappNumber?: string | null;
  whatsappPrefill?: string | null;
}

export function FloatingWhatsAppButton({
  whatsappNumber,
  whatsappPrefill,
}: FloatingWhatsAppButtonProps) {
  const pathname = usePathname();
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > 260);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  const link = buildWhatsAppHref(whatsappNumber, whatsappPrefill);

  const visibilityClass = pastHero
    ? 'translate-y-0 opacity-100 pointer-events-auto'
    : 'translate-y-3 opacity-0 pointer-events-none';

  const className = `fixed bottom-5 right-5 z-40 inline-flex min-h-[48px] items-center gap-2.5 rounded-full border px-4 py-2.5 text-sm font-semibold transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.97] ${visibilityClass}`;

  const style: React.CSSProperties = {
    backgroundColor: 'var(--surface-inverse-deep)',
    color: 'var(--text-on-dark)',
    borderColor: 'var(--color-gold)',
    boxShadow: 'var(--shadow-elevated)',
  };

  const icon = (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20.5 11.8C20.5 16.5 16.7 20.3 12 20.3C10.5 20.3 9.1 19.9 7.9 19.2L3.5 20.5L4.8 16.3C4 15 3.5 13.5 3.5 11.8C3.5 7.1 7.3 3.3 12 3.3C16.7 3.3 20.5 7.1 20.5 11.8Z"
        stroke="var(--color-gold)"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M9.3 8.9C9.1 8.5 8.9 8.5 8.7 8.5H8.2C8 8.5 7.6 8.6 7.4 8.9C7.1 9.2 6.5 9.8 6.5 11C6.5 12.2 7.4 13.4 7.5 13.6C7.6 13.8 9.2 16.3 11.7 17.3C13.8 18.1 14.2 17.9 14.7 17.9C15.2 17.8 16.2 17.2 16.4 16.6C16.6 16 16.6 15.5 16.5 15.4C16.4 15.3 16.2 15.2 15.9 15.1C15.6 14.9 14.4 14.3 14.2 14.2C14 14.1 13.8 14.1 13.6 14.4C13.4 14.7 12.9 15.2 12.8 15.4C12.6 15.6 12.5 15.6 12.2 15.4C11.9 15.3 11 15 9.9 14C9.1 13.3 8.6 12.4 8.4 12.1C8.3 11.8 8.4 11.7 8.5 11.5C8.7 11.4 8.8 11.2 9 11C9.1 10.8 9.2 10.7 9.3 10.5C9.4 10.3 9.3 10.1 9.3 9.9C9.2 9.8 9.4 9.2 9.3 8.9Z"
        fill="var(--text-on-dark)"
      />
    </svg>
  );

  if (link.isExternal) {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp ile iletişime geç"
        tabIndex={pastHero ? 0 : -1}
        onClick={() => trackEvent('whatsapp_click', { source: 'floating' })}
        className={className}
        style={style}
      >
        {icon}
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    );
  }

  return (
    <Link
      href={link.href}
      aria-label="WhatsApp veya iletişim formu"
      tabIndex={pastHero ? 0 : -1}
      className={className}
      style={style}
    >
      {icon}
      <span className="hidden sm:inline">WhatsApp</span>
    </Link>
  );
}
