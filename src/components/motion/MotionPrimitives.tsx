'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useSpring,
  useMotionValue,
} from 'motion/react';

export function ScrollProgressBar() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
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
          'linear-gradient(90deg, var(--color-gold) 0%, var(--color-terracotta) 55%, var(--color-eucalyptus) 100%)',
      }}
      className="fixed left-0 right-0 top-0 z-50 h-[2.5px]"
    />
  );
}

interface MaskedHeadlineProps {
  lines: string[];
  className?: string;
  style?: React.CSSProperties;
}

export function MaskedHeadline({ lines, className = '', style }: MaskedHeadlineProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <h1 className={className} style={style}>
        {lines.map((line, i) => (
          <span key={line} className="block">
            {line}
            {i < lines.length - 1 ? ' ' : ''}
          </span>
        ))}
      </h1>
    );
  }

  return (
    <h1 className={className} style={style}>
      {lines.map((line, idx) => (
        <span key={line} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className="block"
            initial={{ y: '36%', opacity: 0.72 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{
              duration: 0.85,
              delay: idx * 0.11,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

interface CalmRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function CalmReveal({ children, className = '', delay = 0, y = 24 }: CalmRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.86, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.72, delay, ease: [0.16, 1, 0.3, 1] }}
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
        hidden: { opacity: 0.84, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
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
      transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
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

interface TactileDisclosureProps {
  items: DisclosureItem[];
}

export function TactileDisclosure({ items }: TactileDisclosureProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();

  return (
    <div className="border-t" style={{ borderColor: 'var(--border-strong)' }}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `disclosure-panel-${item.id}`;

        return (
          <div
            key={item.id}
            className="border-b transition-colors duration-200"
            style={{
              borderColor: isOpen ? 'var(--color-terracotta)' : 'var(--border-subtle)',
            }}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="group flex w-full items-center justify-between gap-6 py-6 text-left focus-visible:outline-2 focus-visible:-outline-offset-2"
            >
              <span
                className="text-xl font-normal leading-snug transition-colors duration-200 md:text-[1.75rem]"
                style={{
                  fontFamily: 'var(--font-display), Georgia, serif',
                  color: isOpen ? 'var(--accent-primary-hover)' : 'var(--text-heading)',
                }}
              >
                {item.title}
              </span>
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-transform duration-200"
                style={{
                  borderColor: isOpen ? 'var(--accent-primary)' : 'var(--border-strong)',
                  backgroundColor: isOpen ? 'var(--accent-primary)' : 'transparent',
                  color: isOpen ? 'var(--button-primary-text)' : 'var(--text-heading)',
                  transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                }}
              >
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M8 2.75V13.25M2.75 8H13.25"
                    stroke="currentColor"
                    strokeWidth="1.4"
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
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="pb-7 pr-8 md:pr-14"
                >
                  <p
                    className="prose-measure text-base leading-[1.78]"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {item.summary}
                  </p>
                  {item.detail && (
                    <p
                      className="prose-measure mt-2.5 text-sm leading-relaxed"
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
  variant?: 'primary' | 'secondary' | 'gold' | 'ochre' | 'on-dark' | 'on-dark-outline';
  external?: boolean;
  className?: string;
  onClick?: () => void;
}

export function TactileLinkButton({
  href,
  children,
  variant = 'primary',
  external = false,
  className = '',
  onClick,
}: TactileLinkButtonProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20 });
  const springY = useSpring(y, { stiffness: 260, damping: 20 });

  function handleMouseMove(e: React.MouseEvent<HTMLSpanElement>) {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.2;
    x.set(Math.max(-7, Math.min(7, dx)));
    y.set(Math.max(-5, Math.min(5, dy)));
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const baseClass =
    'inline-flex min-h-[48px] items-center justify-center rounded-md px-6 py-3 text-sm font-semibold tracking-tight transition-colors duration-200';

  const variantStyles: Record<NonNullable<TactileLinkButtonProps['variant']>, React.CSSProperties> = {
    primary: {
      backgroundColor: 'var(--button-primary-bg)',
      color: 'var(--button-primary-text)',
    },
    secondary: {
      backgroundColor: 'transparent',
      color: 'var(--text-heading)',
      border: '1px solid var(--border-strong)',
    },
    gold: {
      backgroundColor: 'var(--color-gold)',
      color: 'var(--color-forest)',
    },
    ochre: {
      backgroundColor: 'var(--color-gold)',
      color: 'var(--color-forest)',
    },
    'on-dark': {
      backgroundColor: 'var(--color-gold)',
      color: 'var(--color-forest)',
    },
    'on-dark-outline': {
      backgroundColor: 'var(--surface-dark-pill)',
      color: 'var(--text-on-dark)',
      border: '1px solid var(--border-on-dark-strong)',
    },
  };

  const inner = external ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={`${baseClass} hover:brightness-95 ${className}`}
      style={variantStyles[variant]}
    >
      {children}
    </a>
  ) : (
    <Link
      href={href}
      onClick={onClick}
      className={`${baseClass} hover:brightness-95 ${className}`}
      style={variantStyles[variant]}
    >
      {children}
    </Link>
  );

  if (prefersReduced) {
    return <span className="inline-block">{inner}</span>;
  }

  return (
    <motion.span
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.975 }}
      className="inline-block"
    >
      {inner}
    </motion.span>
  );
}
