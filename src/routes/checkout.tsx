import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/site-nav";
import { useCart } from "@/lib/cart";
import { currency, site } from "@/data/site";
import { buildOrderMessage, waLink } from "@/lib/whatsapp";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — Pickup Order | American Cafe" },
      {
        name: "description",
        content:
          "Review your American Cafe order and send it on WhatsApp for pickup. Ready in 20-30 minutes. Pickup only, no delivery.",
      },
      { property: "og:title", content: "Checkout — Pickup Order | American Cafe" },
      {
        property: "og:description",
        content: "Send your pickup order to American Cafe on WhatsApp. Ready in 20-30 minutes.",
      },
    ],
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const { lines, total } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickupTime, setPickupTime] = useState("");

  const message = buildOrderMessage({ name, phone, lines, total, pickupTime });

  return (
    <div className="pb-16">
      <section className="bg-navy py-12 text-center">
        <p className="script text-2xl text-gold">Almost there</p>
        <h1 className="mt-1 text-4xl uppercase text-navy-foreground sm:text-5xl">Pickup Checkout</h1>
        <p className="mt-3 text-sm font-bold text-red-foreground/90">{site.pickupOnlyNotice}</p>
      </section>

      <div className="mx-auto grid max-w-5xl gap-5 px-5 py-12 sm:px-6 lg:grid-cols-[1.1fr_1fr]">
        <div className="rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
          <h2 className="text-xl uppercase text-navy">Your details</h2>
          <div className="mt-5 space-y-4">
            <label className="block">
              <span className="text-xs font-extrabold uppercase text-muted-foreground">Name</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-red"
              />
            </label>
            <label className="block">
              <span className="text-xs font-extrabold uppercase text-muted-foreground">Mobile</span>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                inputMode="tel"
                placeholder="10-digit mobile number"
                className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-red"
              />
            </label>
            <label className="block">
              <span className="text-xs font-extrabold uppercase text-muted-foreground">
                Preferred pickup time
              </span>
              <input
                value={pickupTime}
                onChange={(e) => setPickupTime(e.target.value)}
                placeholder="e.g. 8:30 PM"
                className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-red"
              />
            </label>
          </div>
          <p className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="size-4" /> Usually ready in {site.prepTimeMin}–{site.prepTimeMax} minutes.
          </p>
        </div>

        <div className="rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
          <h2 className="flex items-center gap-2 text-xl uppercase text-navy">
            <ShoppingBag className="size-5" /> Order summary
          </h2>

          {lines.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sm text-muted-foreground">Your cart is empty.</p>
              <Button asChild variant="navy" className="mt-4 rounded-full">
                <Link to="/menu">Explore Menu</Link>
              </Button>
            </div>
          ) : (
            <>
              <ul className="mt-4 space-y-2">
                {lines.map((l) => (
                  <li key={l.id} className="flex items-start justify-between gap-3 text-sm">
                    <span className="min-w-0">
                      <span className="font-extrabold text-navy">{l.name}</span>
                      {l.note ? (
                        <span className="block text-[11px] text-muted-foreground">{l.note}</span>
                      ) : null}
                      <span className="text-muted-foreground"> x{l.qty}</span>
                    </span>
                    <span className="shrink-0 font-extrabold">{currency(l.price * l.qty)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                <span className="font-display text-lg uppercase text-navy">Total</span>
                <span className="font-display text-2xl text-red">{currency(total)}</span>
              </div>
              <Button asChild variant="red" size="lg" className="mt-5 w-full font-extrabold uppercase">
                <a href={waLink(message)} target="_blank" rel="noreferrer">
                  <WhatsAppIcon className="size-4" /> Send Order on WhatsApp
                </a>
              </Button>
              <Button asChild variant="outlineNavy" size="lg" className="mt-3 w-full font-extrabold">
                <a href={`tel:+${site.phoneIntl}`}>Call {site.phoneDisplay}</a>
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
