'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { useContactDrawer } from './ContactDrawerContext';
import type { ContactFormValues } from '@/lib/contact-schema';
import { buildWhatsAppHref } from '@/lib/whatsapp';
import { trackEvent } from '@/lib/analytics';

interface QuickContactDrawerProps {
  whatsappNumber?: string | null;
  whatsappPrefill?: string | null;
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export function QuickContactDrawer({
  whatsappNumber,
  whatsappPrefill,
}: QuickContactDrawerProps) {
  const { isOpen, initialPreference, initialTopic, closeDrawer } = useContactDrawer();
  const prefersReduced = useReducedMotion();

  const [startedAt, setStartedAt] = useState<number>(() => Date.now());
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [preference, setPreference] =
    useState<ContactFormValues['sessionPreference']>('ankara');
  const [message, setMessage] = useState('');
  const [kvkkConsent, setKvkkConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (isOpen) {
      setStartedAt(Date.now());
      setPreference(initialPreference);
      if (initialTopic) {
        setMessage(`${initialTopic} konusunda ilk değerlendirme seansı için uygun zamanları öğrenebilir miyim?`);
      }
      setStatus('idle');
      setFeedback('');
    }
  }, [isOpen, initialPreference, initialTopic]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, closeDrawer]);

  const whatsapp = buildWhatsAppHref(whatsappNumber, whatsappPrefill);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (process.env.NEXT_PUBLIC_STATIC_PREVIEW === 'true') {
      setStatus('success');
      setFeedback(
        'Bu bağlantı statik içerik önizlemesidir; canlı sitede talebiniz doğrudan e-posta olarak iletilecektir. Şimdilik WhatsApp üzerinden yazabilirsiniz.'
      );
      return;
    }
    setStatus('submitting');
    setFeedback('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          contact,
          sessionPreference: preference,
          message,
          kvkkConsent,
          website,
          startedAt,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string; message?: string };
      if (!res.ok || !data.ok) {
        setStatus('error');
        setFeedback(data.error || 'Lütfen form alanlarını kontrol edin.');
        return;
      }
      setStatus('success');
      trackEvent('contact_form_submitted', { preference });
      setFeedback(data.message || 'Mesajınız ulaştı. En kısa sürede geri dönüş yapılacaktır.');
      setName('');
      setContact('');
      setMessage('');
      setKvkkConsent(false);
    } catch {
      setStatus('error');
      setFeedback('Bağlantı sırasında bir sorun oluştu. Lütfen tekrar deneyin.');
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-contact-drawer-title"
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeDrawer}
            className="fixed inset-0 backdrop-blur-sm"
            style={{ backgroundColor: 'var(--surface-backdrop)' }}
          />

          <motion.div
            initial={prefersReduced ? false : { x: '100%' }}
            animate={{ x: 0 }}
            exit={prefersReduced ? undefined : { x: '100%' }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-lg flex-col overflow-y-auto border-l"
            style={{
              backgroundColor: 'var(--surface-page)',
              borderColor: 'var(--border-strong)',
              boxShadow: 'var(--shadow-elevated)',
            }}
          >
            <div
              className="dark-surface flex items-start justify-between gap-4 p-6 md:p-7"
              style={{
                backgroundColor: 'var(--surface-inverse)',
                color: 'var(--text-on-dark)',
              }}
            >
              <div>
                <p
                  className="text-xs italic"
                  style={{
                    fontFamily: 'var(--font-display), Georgia, serif',
                    color: 'var(--color-gold)',
                  }}
                >
                  Çankaya, Ankara &amp; Online
                </p>
                <h2
                  id="quick-contact-drawer-title"
                  className="mt-1 text-2xl font-light md:text-3xl"
                  style={{ color: 'var(--text-on-dark)' }}
                >
                  İlk değerlendirme talebi
                </h2>
              </div>

              <button
                type="button"
                onClick={closeDrawer}
                aria-label="İletişim çekmecesini kapat"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border"
                style={{
                  borderColor: 'var(--border-on-dark-strong)',
                  color: 'var(--text-on-dark)',
                }}
              >
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path
                    d="M5 5L15 15M15 5L5 15"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <div className="flex-1 p-6 md:p-7">
              {whatsapp.isExternal && (
                <div
                  className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl p-4"
                  style={{ backgroundColor: 'var(--surface-sage)' }}
                >
                  <p className="text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--color-forest)' }}>
                    Daha hızlı yanıt için WhatsApp üzerinden de yazabilirsiniz.
                  </p>
                  <a
                    href={whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', { source: 'drawer' })}
                    className="inline-flex min-h-[40px] shrink-0 items-center rounded-md px-4 py-2 text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--surface-inverse)',
                      color: 'var(--text-on-dark)',
                    }}
                  >
                    WhatsApp&apos;tan Yazın
                  </a>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="drawer-website">Web sitesi</label>
                  <input
                    id="drawer-website"
                    name="website"
                    type="text"
                    aria-hidden="true"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                <div>
                  <span className="block text-xs font-semibold" style={{ color: 'var(--text-heading)' }}>
                    Görüşme tercihi
                  </span>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {(
                      [
                        { id: 'ankara', label: 'Çankaya' },
                        { id: 'online', label: 'Online' },
                        { id: 'undecided', label: 'Kararsızım' },
                      ] as const
                    ).map((opt) => {
                      const active = preference === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setPreference(opt.id)}
                          aria-pressed={active}
                          className="min-h-[42px] rounded-md border px-2 text-xs font-semibold transition-colors"
                          style={{
                            backgroundColor: active ? 'var(--surface-inverse)' : 'var(--surface-card)',
                            color: active ? 'var(--text-on-dark)' : 'var(--text-heading)',
                            borderColor: active ? 'var(--surface-inverse)' : 'var(--border-strong)',
                          }}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="drawer-name" className="block text-xs font-semibold">
                    Ad Soyad
                  </label>
                  <input
                    id="drawer-name"
                    type="text"
                    required
                    placeholder="Adınız ve soyadınız"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 w-full rounded-md border px-3.5 py-2.5 text-base"
                    style={{
                      backgroundColor: 'var(--input-bg)',
                      borderColor: 'var(--input-border)',
                      color: 'var(--input-text)',
                    }}
                  />
                </div>

                <div>
                  <label htmlFor="drawer-contact" className="block text-xs font-semibold">
                    E-posta veya Telefon
                  </label>
                  <input
                    id="drawer-contact"
                    type="text"
                    required
                    placeholder="ornek@eposta.com veya 05xx xxx xx xx"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    className="mt-1.5 w-full rounded-md border px-3.5 py-2.5 text-base"
                    style={{
                      backgroundColor: 'var(--input-bg)',
                      borderColor: 'var(--input-border)',
                      color: 'var(--input-text)',
                    }}
                  />
                </div>

                <div>
                  <label htmlFor="drawer-message" className="block text-xs font-semibold">
                    Kısa mesajınız
                  </label>
                  <textarea
                    id="drawer-message"
                    rows={3}
                    required
                    placeholder="Uygun olduğunuz gün/saatleri kısaca yazabilirsiniz..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1.5 w-full rounded-md border px-3.5 py-2.5 text-base"
                    style={{
                      backgroundColor: 'var(--input-bg)',
                      borderColor: 'var(--input-border)',
                      color: 'var(--input-text)',
                    }}
                  />
                </div>

                <div className="flex items-start gap-2.5">
                  <input
                    id="drawer-kvkk"
                    type="checkbox"
                    checked={kvkkConsent}
                    onChange={(e) => setKvkkConsent(e.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0"
                  />
                  <div className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    <label htmlFor="drawer-kvkk">
                      İletişim bilgilerimin talebime yanıt verilmesi amacıyla işlenmesini onaylıyorum.
                    </label>{' '}
                    <Link
                      href="/gizlilik-ve-kvkk"
                      onClick={closeDrawer}
                      className="underline underline-offset-4"
                      style={{ color: 'var(--text-heading)' }}
                    >
                      KVKK Metni
                    </Link>
                  </div>
                </div>

                {status === 'error' && (
                  <div
                    role="alert"
                    className="rounded-md border px-3.5 py-2.5 text-xs"
                    style={{
                      borderColor: 'var(--accent-primary-hover)',
                      backgroundColor: 'var(--surface-subtle)',
                      color: 'var(--accent-primary-hover)',
                    }}
                  >
                    {feedback}
                  </div>
                )}

                {status === 'success' && (
                  <div
                    role="status"
                    className="rounded-md border px-3.5 py-2.5 text-xs"
                    style={{
                      borderColor: 'var(--accent-botanical)',
                      backgroundColor: 'var(--surface-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {feedback}
                  </div>
                )}

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex min-h-[46px] w-full items-center justify-center rounded-md px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-90 disabled:opacity-60"
                    style={{
                      backgroundColor: 'var(--button-primary-bg)',
                      color: 'var(--button-primary-text)',
                    }}
                  >
                    {status === 'submitting' ? 'Gönderiliyor...' : 'Talebi Gönder'}
                  </button>
                </div>

                <p className="text-[11px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  Lütfen hassas sağlık detayları paylaşmayın. Acil durumlar için 112’yi arayın.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
