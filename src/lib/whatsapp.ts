import { site, currency } from "@/data/site";
import type { CartLine } from "@/lib/cart";

export const waLink = (text: string) =>
  `https://wa.me/${site.phoneIntl}?text=${encodeURIComponent(text)}`;

export function buildOrderMessage(opts: {
  name?: string;
  phone?: string;
  lines: CartLine[];
  total: number;
  pickupTime?: string;
  orderNumber?: string;
}) {
  const rows = opts.lines
    .map((l) => `• ${l.name}${l.note ? ` (${l.note})` : ""} x${l.qty} — ${currency(l.price * l.qty)}`)
    .join("\n");

  return [
    `*New Pickup Order — ${site.name}*`,
    opts.orderNumber ? `Order No: ${opts.orderNumber}` : "",
    opts.name ? `Name: ${opts.name}` : "",
    opts.phone ? `Mobile: ${opts.phone}` : "",
    "",
    rows || "(no items selected yet)",
    "",
    `*Total: ${currency(opts.total)}*`,
    opts.pickupTime ? `Preferred pickup: ${opts.pickupTime}` : "",
    "",
    "This is a PICKUP order — I will collect it from American Cafe.",
  ]
    .filter(Boolean)
    .join("\n");
}
