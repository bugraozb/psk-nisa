'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';

export function ScrollProgressBar() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX,
        transformOrigin: '0% 50%',
        background:
          'linear-gradient(90deg, var(--color-sienna) 0%, var(--color-ochre) 55%, var(--color-olive) 100%)',
      }}
      className="fixed left-0 right-0 top-0 z-50 h-[3px]"
    />
  );
}

interface CalmRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function CalmReveal({ children, className = '', delay = 0, y = 20 }: CalmRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.9, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGroup({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.09 },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0.85, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function TactileCard({
  children,
  className = '',
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className={className}
      style={style}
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

const ACCENT_CYCLE = [
  'var(--color-sienna)',
  'var(--color-olive)',
  'var(--color-ochre)',
  'var(--color-oxblood)',
  'var(--color-sienna)',
];

interface TactileDisclosureProps {
  items: DisclosureItem[];
}

export function TactileDisclosure({ items }: TactileDisclosureProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openId === item.id;
        const panelId = `disclosure-panel-${item.id}`;
        const accent = ACCENT_CYCLE[idx % ACCENT_CYCLE.length];

        return (
          <motion.div
            key={item.id}
            layout={!prefersReduced}
            className="overflow-hidden rounded-xl border transition-colors duration-200"
            style={{
              backgroundColor: isOpen ? 'var(--surface-card)' : 'var(--surface-subtle)',
              borderColor: isOpen ? accent : 'var(--border-subtle)',
              boxShadow: isOpen ? 'var(--shadow-subtle)' : 'none',
            }}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="group flex w-full items-center justify-between gap-4 rounded-xl px-5 py-5 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 md:px-6"
            >
              <span className="flex items-center gap-3.5">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 shrink-0 rounded-full transition-transform duration-200"
                  style={{
                    backgroundColor: accent,
                    transform: isOpen ? 'scale(1.25)' : 'scale(1)',
                  }}
                />
                <span
                  className="text-xl font-medium md:text-2xl"
                  style={{
                    fontFamily: 'var(--font-display), Georgia, serif',
                    color: 'var(--text-heading)',
                  }}
                >
                  {item.title}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-transform duration-200"
                style={{
                  borderColor: isOpen ? accent : 'var(--border-strong)',
                  backgroundColor: isOpen ? accent : 'var(--surface-card)',
                  color:
                    isOpen && accent === 'var(--color-ochre)'
                      ? 'var(--color-oxblood)'
                      : isOpen
                        ? 'var(--button-primary-text)'
                        : 'var(--text-heading)',
                  transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M8 3.25V12.75M3.25 8H12.75"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  initial={prefersReduced ? false : { opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="px-5 pb-6 pl-11 pr-8 md:px-6 md:pl-12"
                >
                  <p
                    className="prose-measure text-base leading-relaxed"
                    style={{ color: 'var(--text-primary)' }}
                  >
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
          </motion.div>
        );
      })}
    </div>
  );
}

interface TactileLinkButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ochre' | 'on-dark' | 'on-dark-outline';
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
    'inline-flex min-h-[46px] items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.97]';

  const variantStyles: Record<NonNullable<TactileLinkButtonProps['variant']>, React.CSSProperties> = {
    primary: {
      backgroundColor: 'var(--button-primary-bg)',
      color: 'var(--button-primary-text)',
      boxShadow: 'var(--shadow-subtle)',
    },
    secondary: {
      backgroundColor: 'var(--surface-card)',
      color: 'var(--text-heading)',
      border: '1px solid var(--border-strong)',
    },
    ochre: {
      backgroundColor: 'var(--color-ochre)',
      color: 'var(--color-oxblood)',
      boxShadow: 'var(--shadow-subtle)',
    },
    'on-dark': {
      backgroundColor: 'var(--color-ochre)',
      color: 'var(--color-oxblood)',
      boxShadow: 'var(--shadow-subtle)',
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
        className={`${baseClass} ${className}`}
        style={variantStyles[variant]}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={`${baseClass} ${className}`} style={variantStyles[variant]}>
      {children}
    </Link>
  );
}
