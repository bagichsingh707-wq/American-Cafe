import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Instagram, Menu as MenuIcon, ShoppingBag, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/brand";
import { useCart } from "@/lib/cart";
import { site } from "@/data/site";
import { waLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const links = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/combos", label: "Combos" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
] as const;

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.28.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.79-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.38 9.38 0 0 1-1.44-5A9.44 9.44 0 0 1 18.72 5.3a9.38 9.38 0 0 1 2.77 6.68 9.44 9.44 0 0 1-9.44 9.52zM20.13 3.9A11.36 11.36 0 0 0 12.05.55C5.79.55.7 5.64.7 11.9c0 2.03.53 4 1.54 5.75L.6 23.45l5.94-1.56a11.3 11.3 0 0 0 5.5 1.4h.01c6.26 0 11.35-5.09 11.35-11.35 0-3.03-1.18-5.88-3.27-8.03z" />
    </svg>
  );
}

export { WhatsAppIcon };

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const { count, setOpen: setCartOpen } = useCart();

  return (
    <>
      <div className="w-full bg-red-600 px-15 py-2.5 text-center text-base font-medium text-white">
        All food images are for illustrative purposes only and are not real.
      </div>

      <header className="sticky top-0 z-50 w-full border-b border-navy/10 bg-background/90 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-3 px-4 py-2.5 sm:px-6">
          <Logo />

          <nav className="hidden min-w-0 items-center justify-center gap-1 lg:flex">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeOptions={{ exact: l.to === "/" }}
                activeProps={{ className: "text-red" }}
                className="rounded-full px-3.5 py-2 text-sm font-extrabold tracking-wide text-navy uppercase transition-colors hover:text-red"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center justify-end gap-1.5">
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="hidden size-9 place-items-center rounded-full text-navy transition-colors hover:bg-secondary hover:text-red sm:grid"
            >
              <Instagram className="size-5" />
            </a>
            <a
              href={waLink("Hi American Cafe! I'd like to place a pickup order.")}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="hidden size-9 place-items-center rounded-full text-veg transition-colors hover:bg-secondary sm:grid"
            >
              <WhatsAppIcon className="size-5" />
            </a>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label="Open cart"
              className="relative grid size-9 place-items-center rounded-full text-navy transition-colors hover:bg-secondary"
            >
              <ShoppingBag className="size-5" />
              {count > 0 ? (
                <span className="absolute -top-0.5 -right-0.5 grid min-w-5 place-items-center rounded-full bg-red px-1 text-[10px] font-extrabold text-red-foreground">
                  {count}
                </span>
              ) : null}
            </button>
            <Button asChild variant="red" size="sm" className="hidden rounded-full font-extrabold uppercase sm:inline-flex">
              <Link to="/menu">Order Now</Link>
            </Button>
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setOpen((v) => !v)}
              className="grid size-9 place-items-center rounded-full text-navy lg:hidden"
            >
              {open ? <X className="size-6" /> : <MenuIcon className="size-6" />}
            </button>
          </div>
        </div>

        <div
          className={cn(
            "overflow-hidden border-t border-navy/10 bg-background transition-[max-height] duration-300 lg:hidden",
            open ? "max-h-96" : "max-h-0",
          )}
        >
          <nav className="flex flex-col px-4 py-2">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: l.to === "/" }}
                activeProps={{ className: "text-red" }}
                className="border-b border-border/60 py-3 text-sm font-extrabold text-navy uppercase last:border-0"
              >
                {l.label}
              </Link>
            ))}
            <Button asChild variant="red" className="my-3 rounded-full font-extrabold uppercase">
              <Link to="/menu" onClick={() => setOpen(false)}>
                Order for Pickup
              </Link>
            </Button>
          </nav>
        </div>
      </header>
    </>
  );
}