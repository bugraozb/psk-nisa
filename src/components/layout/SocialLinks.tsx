import React from 'react';
import Link from 'next/link';

interface SocialLinksProps {
  instagramUrl?: string | null;
  linkedinUrl?: string | null;
  tone?: 'light' | 'dark';
}

function isExternalHttpUrl(url?: string | null): url is string {
  return Boolean(url && /^https?:\/\//i.test(url.trim()));
}

export function SocialLinks({
  instagramUrl,
  linkedinUrl,
  tone = 'light',
}: SocialLinksProps) {
  const isDark = tone === 'dark';

  const itemStyle: React.CSSProperties = isDark
    ? {
        borderColor: 'var(--border-on-dark)',
        color: 'var(--text-on-dark)',
        backgroundColor: 'rgba(250, 246, 238, 0.06)',
      }
    : {
        borderColor: 'var(--border-strong)',
        color: 'var(--text-heading)',
        backgroundColor: 'var(--surface-page)',
      };

  const links = [
    {
      label: 'Instagram',
      url: instagramUrl,
      icon: (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="5"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
        </svg>
      ),
    },
    {
      label: 'LinkedIn',
      url: linkedinUrl,
      icon: (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="4"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path
            d="M8 10.5V16.5M8 7.5V7.6M12 16.5V10.5M12 12.5C12 11.1 13.1 10.5 14.2 10.5C15.5 10.5 16.5 11.4 16.5 13V16.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {links.map((item) => {
        const className =
          'inline-flex min-h-[42px] items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98]';

        if (isExternalHttpUrl(item.url)) {
          return (
            <a
              key={item.label}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={className}
              style={itemStyle}
            >
              {item.icon}
              <span>{item.label}</span>
            </a>
          );
        }

        return (
          <Link
            key={item.label}
            href="/iletisim"
            title={`${item.label} bağlantısı eklenecek`}
            className={className}
            style={itemStyle}
          >
            {item.icon}
            <span>{item.label}</span>
          </Link>
        );
      })}
    </div>
  );
}
