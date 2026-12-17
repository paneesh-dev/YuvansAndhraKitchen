import { BRAND_INFO, formatINR } from '../data/products';

/**
 * Generates a formatted WhatsApp order URL for Yuvan's Andhra Kitchen.
 */
export function buildWhatsAppOrderUrl({ items, customer, subtotal, hasUnpricedItems }) {
  const lines = [
    `🏺 *NEW ORDER — ${BRAND_INFO.name.toUpperCase()}*`,
    `_${BRAND_INFO.tagline}_`,
    '',
    '*Order Items:*',
  ];

  items.forEach((item, index) => {
    const unitPrice = item.prices?.[item.weight];
    const linePriceText =
      unitPrice !== null && unitPrice !== undefined
        ? `${formatINR(unitPrice * item.quantity)} (${formatINR(unitPrice)} × ${item.quantity})`
        : 'Price on Request';

    lines.push(
      `${index + 1}. *${item.name}*${item.teluguName ? ` (${item.teluguName})` : ''}`,
      `   • Weight: ${item.weight} | Qty: ${item.quantity} | ${linePriceText}`
    );
  });

  lines.push('');
  if (hasUnpricedItems && subtotal > 0) {
    lines.push(`*Priced Items Subtotal:* ${formatINR(subtotal)} (+ unpriced items to be confirmed)`);
  } else if (hasUnpricedItems) {
    lines.push('*Total Amount:* To be confirmed on WhatsApp');
  } else {
    lines.push(`*Total Amount:* ${formatINR(subtotal)}`);
  }

  lines.push(
    '',
    '*Customer & Delivery Details:*',
    `• Name: ${customer.name}`,
    `• Mobile: ${customer.mobile}`,
    `• Address: ${customer.address}`,
    `• City & Pincode: ${customer.city}${customer.pincode ? ` - ${customer.pincode}` : ''}`
  );

  if (customer.notes?.trim()) {
    lines.push(`• Delivery Note: ${customer.notes.trim()}`);
  }

  lines.push('', 'Please confirm availability and payment details. Thank you!');

  const message = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${message}`;
}

export function buildGeneralWhatsAppUrl(customMessage = 'Hello Yuvan\'s Andhra Kitchen! I would like to order homemade pickles and podis.') {
  return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(customMessage)}`;
}

export function buildCateringWhatsAppUrl() {
  const message = 'Hello, I am interested in catering services. Please share the menu and pricing details.';
  return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
