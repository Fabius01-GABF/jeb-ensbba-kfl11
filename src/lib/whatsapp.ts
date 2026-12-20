export function buildWhatsAppLink(phoneE164: string, message: string) {
  const digits = phoneE164.replace(/[^\d]/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function formatPhoneDisplay(phoneE164: string) {
  return phoneE164;
}
