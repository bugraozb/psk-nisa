export interface WhatsAppLinkResult {
  href: string;
  isExternal: boolean;
}

const DEFAULT_PREFILL =
  'Merhaba Nisa Hanım, yetişkin bireysel psikoterapi ilk değerlendirme seansı hakkında bilgi almak istiyorum.';

export function buildWhatsAppHref(
  phone?: string | null,
  prefillMessage?: string | null
): WhatsAppLinkResult {
  const digits = (phone ?? '').replace(/\D/g, '');
  if (digits.length < 10) {
    return { href: '/iletisim', isExternal: false };
  }

  const normalized = digits.startsWith('0') ? `9${digits}` : digits;
  const text = encodeURIComponent((prefillMessage ?? '').trim() || DEFAULT_PREFILL);
  return {
    href: `https://wa.me/${normalized}?text=${text}`,
    isExternal: true,
  };
}
