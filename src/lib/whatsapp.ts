export interface WhatsAppLinkResult {
  href: string;
  isExternal: boolean;
}

const DEFAULT_PREFILL =
  'Merhaba, Ankara yüz yüze veya online yetişkin bireysel psikoterapi ilk değerlendirme seansı hakkında bilgi almak istiyorum.';

export function buildWhatsAppHref(
  phone?: string | null,
  prefillMessage?: string | null
): WhatsAppLinkResult {
  let digits = (phone ?? '').replace(/\D/g, '');
  if (digits.length < 10) {
    return { href: '/iletisim', isExternal: false };
  }

  if (digits.startsWith('00')) {
    digits = digits.slice(2);
  }

  let normalized = digits;
  if (digits.length === 10 && digits.startsWith('5')) {
    normalized = `90${digits}`;
  } else if (digits.length === 11 && digits.startsWith('0')) {
    normalized = `9${digits}`;
  }

  const text = encodeURIComponent((prefillMessage ?? '').trim() || DEFAULT_PREFILL);
  return {
    href: `https://wa.me/${normalized}?text=${text}`,
    isExternal: true,
  };
}
