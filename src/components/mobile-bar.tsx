import { Link } from "@tanstack/react-router";
import { Home, ShoppingBag, UtensilsCrossed } from "lucide-react";
import { useCart } from "@/lib/cart";
import { WhatsAppIcon } from "@/components/site-nav";
import { waLink } from "@/lib/whatsapp";

export function MobileBar() {
  const { count, setOpen } = useCart();

  return (
    <>
      <a
        href={waLink("Hi American Cafe! I'd like to place a pickup order.")}
        target="_blank"
        rel="noreferrer"
        aria-label="Order on WhatsApp"
        className="floaty fixed right-4 bottom-22 z-40 grid size-13 place-items-center rounded-full bg-veg text-navy-foreground shadow-[var(--shadow-lift)] md:bottom-6"
      >
        <WhatsAppIcon className="size-6" />
      </a>

      <nav className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-4 border-t border-navy/10 bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden">
        <Link
          to="/"
          activeOptions={{ exact: true }}
          activeProps={{ className: "text-red" }}
          className="flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-extrabold text-navy uppercase"
        >
          <Home className="size-5" /> Home
        </Link>
        <Link
          to="/menu"
          activeProps={{ className: "text-red" }}
          className="flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-extrabold text-navy uppercase"
        >
          <UtensilsCrossed className="size-5" /> Menu
        </Link>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="relative flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-extrabold text-navy uppercase"
        >
          <ShoppingBag className="size-5" />
          Cart
          {count > 0 ? (
            <span className="absolute top-1.5 right-[26%] grid min-w-4 place-items-center rounded-full bg-red px-1 text-[9px] text-red-foreground">
              {count}
            </span>
          ) : null}
        </button>
        <Link
          to="/checkout"
          className="my-1.5 mr-2 ml-1 flex flex-col items-center justify-center rounded-xl bg-red text-[11px] font-extrabold text-red-foreground uppercase"
        >
          Order
        </Link>
      </nav>
      <div className="h-16 md:hidden" />
    </>
  );
}
