import { formatPrice, siteConfig, type CatalogItem } from '../config/siteConfig';

export interface SelectedOption {
  groupTitle: string;
  label: string;
  priceDelta: number;
}

export interface CartEntry {
  key: string;
  item: CatalogItem;
  quantity: number;
  selectedOptions: SelectedOption[];
  note?: string;
  unitPrice: number;
}

export function buildWhatsAppUrl(message: string): string {
  const phone = siteConfig.contact.whatsappNumber.replace(/[^\d]/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encoded}`;
}

export function buildQuickBookingUrl(customText?: string): string {
  return buildWhatsAppUrl(customText ?? siteConfig.contact.defaultBookingMessage);
}

export function buildOrderWhatsAppUrl(params: {
  entries: CartEntry[];
  mode: 'Pickup' | 'Delivery' | 'Dine-In';
  customerName: string;
  detail: string; // time, address, or table note
  notes: string;
}): string {
  const { entries, mode, customerName, detail, notes } = params;
  const lines: string[] = [];

  lines.push(`*${siteConfig.contact.orderHeading}*`);
  lines.push(`Mode: ${mode}`);
  if (customerName.trim()) lines.push(`Name: ${customerName.trim()}`);
  if (detail.trim()) {
    const label = mode === 'Delivery' ? 'Address' : mode === 'Dine-In' ? 'Table / Time' : 'Pickup Time';
    lines.push(`${label}: ${detail.trim()}`);
  }
  lines.push('');
  lines.push('*Items:*');

  let subtotal = 0;
  entries.forEach((entry) => {
    const lineTotal = entry.unitPrice * entry.quantity;
    subtotal += lineTotal;
    lines.push(`• ${entry.quantity}× ${entry.item.name} — ${formatPrice(lineTotal)}`);
    if (entry.selectedOptions.length > 0) {
      lines.push(`   _${entry.selectedOptions.map((o) => o.label).join(', ')}_`);
    }
    if (entry.note?.trim()) {
      lines.push(`   Note: "${entry.note.trim()}"`);
    }
  });

  lines.push('');
  lines.push(`*Estimated Total: ${formatPrice(subtotal)}*`);
  if (notes.trim()) {
    lines.push(`Notes: ${notes.trim()}`);
  }
  lines.push('');
  lines.push('Please confirm availability & preparation time. Thank you!');

  return buildWhatsAppUrl(lines.join('\n'));
}
