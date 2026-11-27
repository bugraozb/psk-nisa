import { describe, it, expect } from 'vitest';
import { contactSchema, isValidEmail, sanitizeHeaderText } from '@/lib/contact-schema';
import { POST } from '@/app/api/contact/route';

describe('Contact schema and API route', () => {
  it('accepts Turkish phone numbers without treating them as emails', () => {
    const parsed = contactSchema.safeParse({
      name: 'Ayşe Yılmaz',
      contact: '0532 123 45 67',
      sessionPreference: 'online',
      message: 'İlk değerlendirme seansı için uygun zamanları öğrenebilir miyim?',
      kvkkConsent: true,
      website: '',
      startedAt: Date.now() - 5000,
    });
    expect(parsed.success).toBe(true);
    expect(isValidEmail('0532 123 45 67')).toBe(false);
  });

  it('rejects missing KVKK consent with 400 and returns simulated success when RESEND_API_KEY is unset', async () => {
    const badReq = new Request('http://localhost/api/contact', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-forwarded-for': '127.0.0.1' },
      body: JSON.stringify({
        name: 'Test',
        contact: 'test@example.com',
        sessionPreference: 'ankara',
        message: 'Merhaba, randevu bilgisi almak istiyorum.',
        kvkkConsent: false,
        website: '',
        startedAt: Date.now() - 5000,
      }),
    });
    expect((await POST(badReq)).status).toBe(400);

    const goodReq = new Request('http://localhost/api/contact', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-forwarded-for': '127.0.0.2' },
      body: JSON.stringify({
        name: 'Test Kullanıcı',
        contact: 'test@example.com',
        sessionPreference: 'ankara',
        message: 'Ankara yüz yüze ilk değerlendirme seansı için uygun günleri öğrenebilir miyim?',
        kvkkConsent: true,
        website: '',
        startedAt: Date.now() - 5000,
      }),
    });
    const res = await POST(goodReq);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.ok).toBe(true);
  });

  it('silently rejects honeypot submissions and blocks overly fast submissions', async () => {
    const botReq = new Request('http://localhost/api/contact', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-forwarded-for': '127.0.0.3' },
      body: JSON.stringify({
        name: 'Bot',
        contact: 'bot@example.com',
        sessionPreference: 'online',
        message: 'Spam mesajı testi için doldurulmuştur.',
        kvkkConsent: true,
        website: 'https://spam.example',
        startedAt: Date.now() - 5000,
      }),
    });
    const botRes = await POST(botReq);
    expect(botRes.status).toBe(200);
    expect((await botRes.json()).ignored).toBe(true);

    const fastReq = new Request('http://localhost/api/contact', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-forwarded-for': '127.0.0.4' },
      body: JSON.stringify({
        name: 'Hızlı Gönderim',
        contact: 'fast@example.com',
        sessionPreference: 'online',
        message: 'Çok hızlı gönderilen form testi.',
        kvkkConsent: true,
        website: '',
        startedAt: Date.now() - 200,
      }),
    });
    expect((await POST(fastReq)).status).toBe(400);
  });

  it('rejects comma/angle-bracket emails and strips CRLF from email header text', () => {
    expect(isValidEmail('a,b@example.com')).toBe(false);
    expect(isValidEmail('a<script>@example.com')).toBe(false);
    expect(sanitizeHeaderText("Ayşe\r\nBcc: evil@example.com")).toBe('Ayşe Bcc: evil@example.com');
  });
});
