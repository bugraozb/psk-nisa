'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

interface CalmRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function CalmReveal({ children, className = '', delay = 0 }: CalmRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.92, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export interface DisclosureItem {
  id: string;
  title: string;
  summary: string;
  detail?: string;
}

interface TactileDisclosureProps {
  items: DisclosureItem[];
}

export function TactileDisclosure({ items }: TactileDisclosureProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();

  return (
    <div className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `disclosure-panel-${item.id}`;

        return (
          <div
            key={item.id}
            className="py-1"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="group flex w-full items-center justify-between gap-4 py-5 text-left transition-colors duration-200 hover:opacity-85"
            >
              <span
                className="text-xl font-medium md:text-2xl"
                style={{
                  fontFamily: 'var(--font-display), Georgia, serif',
                  color: 'var(--text-heading)',
                }}
              >
                {item.title}
              </span>
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-transform duration-200"
                style={{
                  borderColor: isOpen ? 'var(--accent-primary)' : 'var(--border-strong)',
                  backgroundColor: isOpen ? 'var(--accent-primary)' : 'transparent',
                  color: isOpen ? 'var(--button-primary-text)' : 'var(--text-heading)',
                  transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M8 3.25V12.75M3.25 8H12.75"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  initial={prefersReduced ? false : { opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="pb-6 pr-10"
                >
                  <p className="prose-measure text-base leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                    {item.summary}
                  </p>
                  {item.detail && (
                    <p
                      className="prose-measure mt-2 text-sm leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {item.detail}
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

interface TactileLinkButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'on-dark' | 'on-dark-outline';
  external?: boolean;
  className?: string;
}

export function TactileLinkButton({
  href,
  children,
  variant = 'primary',
  external = false,
  className = '',
}: TactileLinkButtonProps) {
  const baseClass =
    'inline-flex min-h-[44px] items-center justify-center rounded-md px-5 py-2.5 text-sm font-medium transition-transform duration-150 active:scale-[0.985]';

  const variantStyles: Record<NonNullable<TactileLinkButtonProps['variant']>, React.CSSProperties> = {
    primary: {
      backgroundColor: 'var(--button-primary-bg)',
      color: 'var(--button-primary-text)',
    },
    secondary: {
      backgroundColor: 'var(--button-secondary-bg)',
      color: 'var(--button-secondary-text)',
      border: '1px solid var(--button-secondary-border)',
    },
    'on-dark': {
      backgroundColor: 'var(--color-ochre)',
      color: 'var(--color-oxblood)',
    },
    'on-dark-outline': {
      backgroundColor: 'transparent',
      color: 'var(--text-on-dark)',
      border: '1px solid var(--border-on-dark)',
    },
  };

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseClass} hover:opacity-90 ${className}`}
        style={variantStyles[variant]}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={`${baseClass} hover:opacity-90 ${className}`}
      style={variantStyles[variant]}
    >
      {children}
    </Link>
  );
}
