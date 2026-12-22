import { Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { VegBadge } from "@/components/brand";
import { WhatsAppIcon } from "@/components/site-nav";
import { useCart } from "@/lib/cart";
import { currency, site } from "@/data/site";
import { buildOrderMessage, waLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function CartDrawer() {
  const { lines, total, isOpen, setOpen, setQty, remove, count } = useCart();

  return (
    <>
      <div
        onClick={() => setOpen(false)}
        className={cn(
          "fixed inset-0 z-60 bg-navy/50 backdrop-blur-[2px] transition-opacity duration-300",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        aria-hidden="true"
      />
      <aside
        aria-label="Your cart"
        className={cn(
          "fixed top-0 right-0 z-70 flex h-dvh w-full max-w-md flex-col bg-background shadow-[var(--shadow-lift)] transition-transform duration-300 ease-out",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border bg-navy px-5 py-4">
          <div className="flex min-w-0 items-center gap-2 text-navy-foreground">
            <ShoppingBag className="size-5 shrink-0" />
            <h2 className="truncate text-lg uppercase">Your Order ({count})</h2>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close cart"
            className="grid size-9 shrink-0 place-items-center rounded-full text-navy-foreground hover:bg-navy-foreground/10"
          >
            <X className="size-5" />
          </button>
        </div>

        <p className="bg-red/10 px-5 py-2 text-center text-xs font-bold text-red">
          {site.pickupOnlyNotice}
        </p>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {lines.length === 0 ? (
            <div className="grid h-full place-items-center text-center">
              <div>
                <p className="text-sm text-muted-foreground">Your cart is empty.</p>
                <Button asChild variant="navy" className="mt-4 rounded-full">
                  <Link to="/menu" onClick={() => setOpen(false)}>
                    Explore Menu
                  </Link>
                </Button>
              </div>
            </div>
          ) : (
            <ul className="space-y-3">
              {lines.map((l) => (
                <li
                  key={l.id}
                  className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 rounded-2xl border border-border bg-card p-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      {typeof l.veg === "boolean" ? <VegBadge veg={l.veg} /> : null}
                      <p className="truncate text-sm font-extrabold text-navy">{l.name}</p>
                    </div>
                    {l.note ? <p className="text-[11px] text-muted-foreground">{l.note}</p> : null}
                    <p className="mt-1 font-display text-base text-red">{currency(l.price * l.qty)}</p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => remove(l.id)}
                      aria-label={`Remove ${l.name}`}
                      className="text-muted-foreground transition-colors hover:text-red"
                    >
                      <Trash2 className="size-4" />
                    </button>
                    <div className="flex items-center gap-1 rounded-full border border-border">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() => setQty(l.id, l.qty - 1)}
                        className="grid size-7 place-items-center rounded-full hover:bg-secondary"
                      >
                        <Minus className="size-3.5" />
                      </button>
                      <span className="w-5 text-center text-sm font-extrabold">{l.qty}</span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() => setQty(l.id, l.qty + 1)}
                        className="grid size-7 place-items-center rounded-full hover:bg-secondary"
                      >
                        <Plus className="size-3.5" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {lines.length > 0 ? (
          <div className="space-y-3 border-t border-border bg-card px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Subtotal</span>
              <span>{currency(total)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-display text-lg text-navy uppercase">Total</span>
              <span className="font-display text-2xl text-red">{currency(total)}</span>
            </div>
            <Button asChild variant="red" size="lg" className="w-full font-extrabold uppercase">
              <Link to="/checkout" onClick={() => setOpen(false)}>
                Proceed to Pickup Order
              </Link>
            </Button>
            <Button asChild variant="outlineNavy" size="lg" className="w-full font-extrabold">
              <a
                href={waLink(buildOrderMessage({ lines, total }))}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon className="size-4" /> Order on WhatsApp
              </a>
            </Button>
          </div>
        ) : null}
      </aside>
    </>
  );
}
