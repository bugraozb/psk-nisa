'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import type { ContactFormValues } from '@/lib/contact-schema';
import { trackEvent } from '@/lib/analytics';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export function ContactForm() {
  const [startedAt] = useState<number>(() => Date.now());
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [sessionPreference, setSessionPreference] =
    useState<ContactFormValues['sessionPreference']>('ankara');
  const [message, setMessage] = useState('');
  const [kvkkConsent, setKvkkConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState<FormStatus>('idle');
  const [feedback, setFeedback] = useState('');

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (process.env.NEXT_PUBLIC_STATIC_PREVIEW === 'true') {
      setStatus('success');
      setFeedback(
        'Bu bağlantı statik içerik önizlemesidir; canlı sitede mesajınız doğrudan e-posta olarak iletilecektir. Şimdilik WhatsApp üzerinden ulaşabilirsiniz.'
      );
      return;
    }
    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          contact,
          sessionPreference,
          message,
          kvkkConsent,
          website,
          startedAt,
        }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string; message?: string };

      if (!response.ok || !data.ok) {
        setStatus('error');
        setFeedback(data.error || 'Mesajınız gönderilemedi. Lütfen bilgilerinizi kontrol edin.');
        return;
      }

      setStatus('success');
      trackEvent('contact_form_submitted', { preference: sessionPreference });
      setFeedback(
        data.message || 'Mesajınız ulaştı. En kısa sürede sizinle iletişime geçilecektir.'
      );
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
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border p-7 md:p-9"
      style={{
        backgroundColor: 'var(--surface-card)',
        borderColor: 'var(--border-subtle)',
        boxShadow: 'var(--shadow-subtle)',
      }}
    >
      <h2 className="text-2xl font-medium md:text-3xl">Mesaj gönderin</h2>
      <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
        İlk değerlendirme seansı için uygun olduğunuz gün ve saatleri paylaşabilirsiniz.
      </p>

      {/* Honeypot field hidden from human users */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Web sitesi</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          aria-hidden="true"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="mt-6 space-y-5">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium">
            Ad Soyad
          </label>
          <input
            id="contact-name"
            name="name"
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
          <label htmlFor="contact-channel" className="block text-sm font-medium">
            E-posta veya Telefon
          </label>
          <input
            id="contact-channel"
            name="contact"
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
          <label htmlFor="contact-preference" className="block text-sm font-medium">
            Görüşme Tercihi
          </label>
          <select
            id="contact-preference"
            name="sessionPreference"
            value={sessionPreference}
            onChange={(e) =>
              setSessionPreference(e.target.value as ContactFormValues['sessionPreference'])
            }
            className="mt-1.5 w-full rounded-md border px-3.5 py-2.5 text-base"
            style={{
              backgroundColor: 'var(--input-bg)',
              borderColor: 'var(--input-border)',
              color: 'var(--input-text)',
            }}
          >
            <option value="ankara">Ankara Yüz Yüze</option>
            <option value="online">Online Görüşme</option>
            <option value="undecided">Henüz Karar Vermedim</option>
          </select>
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-sm font-medium">
            Mesajınız
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            placeholder="Görüşmek istediğiniz gün/saat aralığını kısaca yazabilirsiniz..."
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

        <div className="flex items-start gap-3">
          <input
            id="contact-kvkk"
            name="kvkkConsent"
            type="checkbox"
            checked={kvkkConsent}
            onChange={(e) => setKvkkConsent(e.target.checked)}
            className="mt-1 h-4 w-4 shrink-0"
          />
          <div className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            <label htmlFor="contact-kvkk">
              Kişisel verilerimin talebime yanıt verilmesi amacıyla işlenmesini onaylıyorum.
            </label>{' '}
            <Link
              href="/gizlilik-ve-kvkk"
              className="underline underline-offset-4"
              style={{ color: 'var(--text-heading)' }}
            >
              KVKK ve Gizlilik Aydınlatma Metni
            </Link>
          </div>
        </div>
      </div>

      {status === 'error' && (
        <div
          role="alert"
          className="mt-5 rounded-md border px-4 py-3 text-sm"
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
          className="mt-5 rounded-md border px-4 py-3 text-sm"
          style={{
            borderColor: 'var(--accent-botanical)',
            backgroundColor: 'var(--surface-subtle)',
            color: 'var(--text-primary)',
          }}
        >
          {feedback}
        </div>
      )}

      <div className="mt-6">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex min-h-[46px] w-full items-center justify-center rounded-md px-6 py-3 text-sm font-medium transition-opacity duration-150 hover:opacity-90 disabled:opacity-60 sm:w-auto"
          style={{
            backgroundColor: 'var(--button-primary-bg)',
            color: 'var(--button-primary-text)',
          }}
        >
          {status === 'submitting' ? 'Gönderiliyor...' : 'Mesajı Gönder'}
        </button>
      </div>

      <p
        className="mt-6 border-t pt-4 text-xs leading-relaxed"
        style={{
          borderColor: 'var(--border-subtle)',
          color: 'var(--text-secondary)',
        }}
      >
        Lütfen bu formda hassas sağlık detayları paylaşmayın; yalnızca iletişim bilgilerinizi ve
        uygun olduğunuz zamanları yazmanız yeterlidir. Acil psikolojik destek gerektiren
        durumlarda lütfen 112 Acil Yardım Hattı’na başvurun.
      </p>
    </form>
  );
}
