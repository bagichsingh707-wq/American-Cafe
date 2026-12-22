import { Link } from "@tanstack/react-router";
import { Instagram, Phone } from "lucide-react";
import logoAsset from "@/assets/logo.png.asset.json";
import { site } from "@/data/site";
import { WhatsAppIcon } from "@/components/site-nav";
import { waLink } from "@/lib/whatsapp";

const links = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/combos", label: "Combos" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteFooter() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="h-1.5 stars-strip" />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <img
            src={logoAsset.url}
            alt="American Cafe logo"
            loading="lazy"
            width={915}
            height={780}
            className="h-20 w-auto"
          />
          <p className="mt-4 max-w-xs text-sm text-navy-foreground/70">
            Hot &amp; fresh burgers, pizzas, wraps, chicken, shakes and more — freshly prepared for
            pickup.
          </p>
        </div>

        <nav className="flex flex-col gap-2">
          <h3 className="text-lg uppercase text-gold">Explore</h3>
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm font-bold text-navy-foreground/80 transition-colors hover:text-red"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-3">
          <h3 className="text-lg uppercase text-gold">Contact</h3>
          <a
            href={`tel:+${site.phoneIntl}`}
            className="flex items-center gap-2 text-sm font-bold text-navy-foreground/85 hover:text-red"
          >
            <Phone className="size-4" /> {site.phoneDisplay}
          </a>
          <a
            href={waLink("Hi American Cafe! I'd like to place a pickup order.")}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-sm font-bold text-navy-foreground/85 hover:text-red"
          >
            <WhatsAppIcon className="size-4" /> WhatsApp us
          </a>
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-sm font-bold text-navy-foreground/85 hover:text-red"
          >
            <Instagram className="size-4" /> {site.instagramHandle}
          </a>
          <p className="mt-2 inline-flex w-fit rounded-full bg-red px-3 py-1.5 text-xs font-extrabold uppercase text-red-foreground">
            Pickup Only — No Home Delivery
          </p>
        </div>
      </div>
      <div className="border-t border-navy-foreground/10 px-5 py-5 text-center text-xs text-navy-foreground/60">
        © 2026 American Cafe. All Rights Reserved.
      </div>
    </footer>
  );
}
