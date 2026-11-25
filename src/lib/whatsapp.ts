// Builds wa.me deep links. The number is the owner's digits only (country code
// first, no "+"), e.g. "917207022577".

export function buildWhatsAppLink(whatsappNumber: string, message: string): string {
  const digits = whatsappNumber.replace(/\D/g, '');
  const query = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${digits}${query}`;
}

/** "917207022577" -> "+91 72070 22577" (Indian mobile); other numbers just get a "+". */
export function formatPhone(number: string): string {
  const digits = number.replace(/\D/g, '');
  const india = /^91(\d{5})(\d{5})$/.exec(digits);
  return india ? `+91 ${india[1]} ${india[2]}` : `+${digits}`;
}
