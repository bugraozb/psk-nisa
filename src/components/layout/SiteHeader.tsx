'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, useReducedMotion } from 'motion/react';
import { ScrollProgressBar } from '@/components/motion/MotionPrimitives';

const NAV_ITEMS = [
  { href: '/hakkimda', label: 'Hakkımda' },
  { href: '/calisma-alanlari', label: 'Çalışma Alanları' },
  { href: '/yazilar', label: 'Blog' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <ScrollProgressBar />
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-md"
        style={{
          backgroundColor: 'rgba(250, 246, 238, 0.92)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="editorial-container flex h-20 items-center justify-between gap-6">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-2xl font-medium tracking-tight"
            style={{
              fontFamily: 'var(--font-display), Georgia, serif',
              color: 'var(--text-heading)',
            }}
          >
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: 'var(--color-sienna)' }}
            />
            Nisanur Aygün
          </Link>

          <nav aria-label="Ana menü" className="hidden items-center gap-2 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className="relative rounded-md px-3.5 py-2 text-sm font-medium underline-offset-4 hover:underline"
                  style={{
                    color: isActive ? 'var(--accent-primary-hover)' : 'var(--text-primary)',
                  }}
                >
                  {isActive && !prefersReduced && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-md"
                      style={{ backgroundColor: 'var(--color-parchment)' }}
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:block">
            <Link
              href="/iletisim"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.97]"
              style={{
                backgroundColor: 'var(--button-primary-bg)',
                color: 'var(--button-primary-text)',
                boxShadow: 'var(--shadow-subtle)',
              }}
            >
              İletişime Geç
            </Link>
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border md:hidden"
            style={{
              borderColor: 'var(--border-strong)',
              color: 'var(--text-heading)',
              backgroundColor: 'var(--surface-card)',
            }}
          >
            {mobileOpen ? (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M5 5L15 15M15 5L5 15"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M3.5 6H16.5M3.5 10H16.5M3.5 14H16.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>

        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="border-t px-5 py-6 md:hidden"
            style={{
              backgroundColor: 'var(--surface-page)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <nav aria-label="Mobil menü" className="flex flex-col gap-3">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center rounded-md px-3 text-base font-medium"
                    style={{
                      color: isActive ? 'var(--accent-primary-hover)' : 'var(--text-primary)',
                      backgroundColor: isActive ? 'var(--color-parchment)' : 'transparent',
                    }}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/iletisim"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold"
                style={{
                  backgroundColor: 'var(--button-primary-bg)',
                  color: 'var(--button-primary-text)',
                }}
              >
                İletişime Geç
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
