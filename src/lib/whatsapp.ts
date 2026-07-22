import type { CartItem } from '../context/CartContext'

/**
 * Builds a wa.me URL with a pre-filled order message.
 *
 * @param items    Cart items
 * @param total    Order total (GHS)
 * @param phone    WhatsApp phone number in international format, e.g. 233XXXXXXXXX
 * @returns        Full wa.me URL ready to open
 */
export function buildWhatsAppUrl(items: CartItem[], total: number, phone: string): string {
  const lines = items.map((item) => {
    const sizePart = item.selectedSize ? ` (${item.selectedSize})` : ''
    return `- ${item.product.name}${sizePart} x${item.quantity} — GHS ${(item.product.price * item.quantity).toFixed(2)}`
  })

  const message = [
    "Hi! I'd like to order:",
    ...lines,
    `Total: GHS ${total.toFixed(2)}`,
  ].join('\n')

  const encoded = encodeURIComponent(message)
  return `https://wa.me/${phone}?text=${encoded}`
}
