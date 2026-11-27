import { z } from 'zod';

const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;
const TR_PHONE_REGEX = /^(?:\+?90|0)?5\d{9}$/;

export function sanitizeHeaderText(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

export function isValidEmail(value: string): boolean {
  return EMAIL_REGEX.test(value.trim());
}

export function isValidTurkishPhone(value: string): boolean {
  const digits = value.replace(/[\s\-()]/g, '');
  return TR_PHONE_REGEX.test(digits);
}

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Lütfen adınızı ve soyadınızı yazın.')
    .max(120, 'Ad soyad alanı çok uzun.'),
  contact: z
    .string()
    .trim()
    .refine(
      (val) => isValidEmail(val) || isValidTurkishPhone(val),
      'Lütfen geçerli bir e-posta adresi veya cep telefonu numarası yazın.'
    ),
  sessionPreference: z.enum(['ankara', 'online', 'undecided']),
  message: z
    .string()
    .trim()
    .min(10, 'Lütfen kısaca talebinizi ve uygun olduğunuz zamanları belirtin.')
    .max(2000, 'Mesajınız 2000 karakteri geçmemelidir.'),
  kvkkConsent: z.literal(true, {
    errorMap: () => ({ message: 'Devam etmek için KVKK aydınlatma onayını işaretlemeniz gerekir.' }),
  }),
  website: z.string().optional().default(''),
  startedAt: z.number().int(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export const SESSION_PREFERENCE_LABELS: Record<ContactFormValues['sessionPreference'], string> = {
  ankara: 'Ankara Yüz Yüze',
  online: 'Online Görüşme',
  undecided: 'Henüz Karar Vermedim',
};
