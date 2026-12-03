export const COMPANY_CONTACT = {
  email: 'YATRANEXTPVTLTD@GMAIL.COM',
  phone: '+91 7428107773',
  phoneHref: 'tel:+917428107773',
  // WhatsApp Business number with country code and no '+' or spaces.
  whatsappNumber: '917428107773',
};

export function buildWhatsAppInquiryUrl(message) {
  const encodedText = encodeURIComponent(message);
  if (COMPANY_CONTACT.whatsappNumber) {
    return `https://wa.me/${COMPANY_CONTACT.whatsappNumber}?text=${encodedText}`;
  }
  return `https://wa.me/?text=${encodedText}`;
}

export function buildMailtoInquiryUrl(subject, body) {
  return `mailto:${COMPANY_CONTACT.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}
