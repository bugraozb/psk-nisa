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
        className="dark-surface sticky top-0 z-40 border-b backdrop-blur-md"
        style={{
          backgroundColor: 'var(--surface-header-glass)',
          borderColor: 'var(--border-on-dark)',
        }}
      >
        <div className="editorial-container flex h-[74px] items-center justify-between gap-6">
          <Link
            href="/"
            className="text-[1.65rem] font-normal tracking-tight transition-opacity hover:opacity-90"
            style={{
              fontFamily: 'var(--font-display), Georgia, serif',
              color: 'var(--text-on-dark)',
            }}
          >
            Nisanur Aygün
          </Link>

          <nav aria-label="Ana menü" className="hidden items-center gap-7 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className="relative py-2 text-sm font-medium transition-colors duration-150"
                  style={{
                    color: isActive ? 'var(--color-gold)' : 'var(--text-on-dark)',
                  }}
                >
                  {item.label}
                  {isActive && !prefersReduced && (
                    <motion.span
                      layoutId="active-nav-underline"
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute bottom-0 left-0 right-0 h-[1.5px]"
                      style={{ backgroundColor: 'var(--color-gold)' }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:block">
            <Link
              href="/iletisim"
              className="inline-flex min-h-[42px] items-center justify-center rounded-md px-5 py-2 text-sm font-semibold transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.97]"
              style={{
                backgroundColor: 'var(--color-gold)',
                color: 'var(--color-forest)',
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
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border md:hidden"
            style={{
              borderColor: 'var(--border-on-dark-strong)',
              color: 'var(--text-on-dark)',
              backgroundColor: 'var(--surface-dark-pill)',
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
              backgroundColor: 'var(--surface-inverse-deep)',
              borderColor: 'var(--border-on-dark)',
            }}
          >
            <nav aria-label="Mobil menü" className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[48px] items-center border-b text-base font-medium"
                    style={{
                      color: isActive ? 'var(--color-gold)' : 'var(--text-on-dark)',
                      borderColor: 'var(--border-on-dark)',
                    }}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/iletisim"
                onClick={() => setMobileOpen(false)}
                className="mt-4 inline-flex min-h-[48px] items-center justify-center rounded-md px-5 py-3 text-sm font-semibold"
                style={{
                  backgroundColor: 'var(--color-gold)',
                  color: 'var(--color-forest)',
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
