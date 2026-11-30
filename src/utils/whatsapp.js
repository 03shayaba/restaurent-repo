/**
 * Builds a clean WhatsApp click-to-chat URL with an optional pre-filled message.
 * @param {string} phone - Phone number with country code (digits or formatted).
 * @param {string} message - Pre-filled message text.
 * @returns {string}
 */
export function buildWhatsAppUrl(phone, message = '') {
  const digits = String(phone || '').replace(/[^\d]/g, '');
  const base = `https://wa.me/${digits}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

/**
 * Formats a numeric price with currency symbol.
 * @param {number|string} price
 * @param {string} currency
 * @returns {string}
 */
export function formatPrice(price, currency = '$') {
  const num = Number(price);
  if (Number.isNaN(num)) return `${currency}${price}`;
  return `${currency}${num.toFixed(2)}`;
}

