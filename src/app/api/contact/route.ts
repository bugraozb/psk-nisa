import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import {
  contactSchema,
  isValidEmail,
  sanitizeHeaderText,
  SESSION_PREFERENCE_LABELS,
} from '@/lib/contact-schema';
import { checkRateLimit } from '@/lib/rate-limit';
import { getSiteSettings } from '@/sanity/queries';

const MIN_DWELL_MS = 2000;

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Geçersiz istek gövdesi.' }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message || 'Lütfen form alanlarını kontrol edin.';
    return NextResponse.json({ ok: false, error: firstIssue }, { status: 400 });
  }

  const data = parsed.data;

  // Honeypot field filled by bots -> silently return 200 without sending mail
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json({ ok: true, ignored: true });
  }

  // Minimum dwell time check
  if (Date.now() - data.startedAt < MIN_DWELL_MS) {
    return NextResponse.json(
      { ok: false, error: 'Form çok hızlı gönderildi. Lütfen birkaç saniye bekleyip tekrar deneyin.' },
      { status: 400 }
    );
  }

  const ip =
    request.headers.get('x-real-ip')?.trim() ||
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'unknown';

  if (!checkRateLimit(ip).allowed) {
    return NextResponse.json(
      { ok: false, error: 'Çok fazla istek gönderdiniz. Lütfen birkaç dakika sonra tekrar deneyin.' },
      { status: 429 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const settings = await getSiteSettings();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || settings.contactEmail;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || 'nisaaygun.com <iletisim@send.nisaaygun.com>';

  if (!apiKey) {
    return NextResponse.json({
      ok: true,
      mode: 'simulated',
      message:
        'Mesajınız test modunda alındı (RESEND_API_KEY tanımlandığında e-posta gönderimi otomatik aktif olur).',
    });
  }

  const preferenceLabel = SESSION_PREFERENCE_LABELS[data.sessionPreference];
  const safeName = sanitizeHeaderText(data.name);

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      ...(isValidEmail(data.contact) ? { replyTo: data.contact } : {}),
      subject: `Yeni İletişim Talebi (${preferenceLabel}) - ${safeName}`,
      text: [
        `Ad Soyad: ${safeName}`,
        `İletişim: ${data.contact}`,
        `Görüşme Tercihi: ${preferenceLabel}`,
        '',
        'Mesaj:',
        data.message,
      ].join('\n'),
    });

    if (error) {
      return NextResponse.json(
        { ok: false, error: 'Mesajınız şu an iletilemedi. Lütfen daha sonra tekrar deneyin veya WhatsApp üzerinden yazın.' },
        { status: 502 }
      );
    }
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Mesajınız şu an iletilemedi. Lütfen daha sonra tekrar deneyin veya WhatsApp üzerinden yazın.' },
      { status: 502 }
    );
  }

  return NextResponse.json({
    ok: true,
    mode: 'live',
    message: 'Mesajınız ulaştı. En kısa sürede geri dönüş yapılacaktır.',
  });
}
