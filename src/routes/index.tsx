import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, Flame, Instagram, Leaf, Phone, ShoppingBag, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/brand";
import { WhatsAppIcon } from "@/components/site-nav";
import { ItemCard } from "@/components/menu-cards";
import { menuItems } from "@/data/menu";
import { site } from "@/data/site";
import { waLink } from "@/lib/whatsapp";
import heroSpread from "@/assets/hero-spread.jpg";
import foodBurger from "@/assets/food-burger.jpg";
import foodPizza from "@/assets/food-pizza.jpg";
import foodChicken from "@/assets/food-chicken.jpg";
import foodShake from "@/assets/food-shake.jpg";
import foodFries from "@/assets/food-fries.jpg";
import foodSalad from "@/assets/food-salad.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "American Cafe | Burgers, Pizza & Shakes — Pickup Only" },
      {
        name: "description",
        content:
          "American Cafe serves fresh burgers, pizzas, wraps, chicken and thick shakes. Order online for pickup or send your order on WhatsApp — ready in 20-30 minutes.",
      },
      { property: "og:title", content: "American Cafe | Burgers, Pizza & Shakes" },
      {
        property: "og:description",
        content: "Fresh food, great taste, good vibes. Pickup-only ordering with WhatsApp support.",
      },
    ],
  }),
  component: Index,
});

const categoryCards = [
  { label: "Burgers", image: foodBurger, note: "From ₹49" },
  { label: "Pizza", image: foodPizza, note: "From ₹99" },
  { label: "Chicken", image: foodChicken, note: "Crispy & juicy" },
  { label: "Shakes", image: foodShake, note: "Thick & creamy" },
  { label: "Fries", image: foodFries, note: "Loaded options" },
  { label: "Salads", image: foodSalad, note: "Fresh bowls" },
];

const favoriteIds = [
  "veg-burgers-classic-burger",
  "veg-burgers-supervegi-burger",
  "nv-burgers-chicken-burger",
  "shake-oreo-shake",
];

function Index() {
  const favorites = favoriteIds
    .map((id) => menuItems.find((i) => i.id === id))
    .filter((i): i is NonNullable<typeof i> => Boolean(i));
  const fallback = menuItems.slice(0, 4);
  const featured = favorites.length >= 4 ? favorites : fallback;

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy">
        <img
          src={heroSpread}
          alt="American Cafe burgers, pizza and fries spread"
          className="absolute inset-0 size-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/40" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 py-20 sm:px-6 lg:grid-cols-2 lg:py-28">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="inline-flex items-center gap-2 rounded-full bg-red px-4 py-1.5 text-xs font-extrabold tracking-wide text-red-foreground uppercase">
              <Flame className="size-3.5" /> Pickup Only — No Delivery
            </span>
            <p className="script mt-5 text-3xl text-gold">{site.tagline}</p>
            <h1 className=" font-sembold mt-2 text-5xl leading-[0.95] text-navy-foreground uppercase sm:text-6xl lg:text-7xl">
              American Cafe
            </h1>
            <p className="mt-5 max-w-lg text-base text-navy-foreground/80">
              Juicy burgers, hand-stretched pizzas, crispy chicken and thick shakes — made fresh to
              order and ready for pickup in {site.prepTimeMin}–{site.prepTimeMax} minutes.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="red" size="lg" className="font-extrabold uppercase">
                <Link to="/menu">
                  <ShoppingBag className="size-4" /> Order for Pickup
                </Link>
              </Button>
              <Button asChild variant="gold" size="lg" className="font-extrabold uppercase">
                <a href={waLink("Hi American Cafe! I'd like to place a pickup order.")} target="_blank" rel="noreferrer">
                  <WhatsAppIcon className="size-4" /> WhatsApp Us
                </a>
              </Button>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 text-navy-foreground">
              <div>
                <dt className="text-[11px] font-bold uppercase opacity-70">Ready in</dt>
                <dd className="font-display text-2xl text-gold">{site.prepTimeMin}-{site.prepTimeMax}m</dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold uppercase opacity-70">Dishes</dt>
                <dd className="font-display text-2xl text-gold">{menuItems.length}+</dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold uppercase opacity-70">Starting at</dt>
                <dd className="font-display text-2xl text-gold">₹49</dd>
                <div className="absolute -center -left-0 rounded-2xl bg-red px-3 py-2 text-red-foreground shadow-[var(--shadow-lift)]">
              <p className="font-display text-xl uppercase">{site.offer.headline}</p>
              <p className="text-[11px] font-bold opacity-90">{site.offer.note}</p>
            </div>
              </div>
            </dl>
          </div>

          <div className="relative hidden lg:block">
            <img
              src={heroSpread}
              alt="Signature American Cafe meal"
              className="floaty aspect-square w-full rounded-[2rem] object-cover shadow-[var(--shadow-lift)]"
            />
            
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6">
        <SectionHeading kicker="What's cooking" title="Browse by Craving" subtitle="Tap a category to jump straight into the full menu." />
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categoryCards.map((c) => (
            <Link
              key={c.label}
              to="/menu"
              className="group relative overflow-hidden rounded-2xl shadow-[var(--shadow-card)] transition-transform duration-300 hover:-translate-y-1"
            >
              <img
                src={c.image}
                alt={`${c.label} at American Cafe`}
                loading="lazy"
                className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3 text-navy-foreground">
                <p className="font-display text-lg uppercase">{c.label}</p>
                <p className="text-[11px] font-bold text-gold">{c.note}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Customer Favorites */}
      <section className="bg-secondary/60 py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <SectionHeading kicker="Most loved" title="Customer Favorites" subtitle="The dishes our regulars keep coming back for." />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button asChild variant="navy" size="lg" className="rounded-full font-extrabold uppercase">
              <Link to="/menu">See Full Menu</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6">
        <SectionHeading kicker="Why American Cafe" title="Made Fresh, Every Order" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Flame, title: "Cooked to Order", text: "Nothing sits under a lamp — we fire it up when you order." },
            { icon: Leaf, title: "Veg & Non-Veg", text: "Clearly marked menu with a huge pure-veg selection." },
            { icon: Clock, title: "Quick Pickup", text: `Ready in ${site.prepTimeMin}–${site.prepTimeMax} minutes on most orders.` },
            { icon: Star, title: "Value Combos", text: "Combo deals and a Tuesday & Friday pizza offer." },
          ].map((f) => (
            <article
              key={f.title}
              className="rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-card)] transition-transform duration-300 hover:-translate-y-1"
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-red/10 text-red">
                <f.icon className="size-6" />
              </span>
              <h3 className="mt-4 font-display text-xl uppercase text-navy">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Pickup info */}
      <section className="bg-navy py-16 text-navy-foreground">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <SectionHeading light kicker="How it works" title="Pickup In 3 Steps" subtitle={site.pickupOnlyNotice} />
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              { n: "01", title: "Build your order", text: "Add items from the menu or combos to your cart." },
              { n: "02", title: "Send it over", text: "Checkout sends your order straight to us on WhatsApp." },
              { n: "03", title: "Collect & enjoy", text: `Pick it up hot in ${site.prepTimeMin}–${site.prepTimeMax} minutes.` },
            ].map((s) => (
              <li key={s.n} className="rounded-3xl border border-navy-foreground/15 bg-navy-foreground/5 p-6">
                <p className="font-display text-4xl text-gold">{s.n}</p>
                <h3 className="mt-2 font-display text-xl uppercase">{s.title}</h3>
                <p className="mt-2 text-sm text-navy-foreground/75">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="mx-auto max-w-5xl px-5 py-16 sm:px-6">
        <div className="rounded-[2rem] border border-border bg-card p-8 text-center shadow-[var(--shadow-card)] sm:p-12">
          <p className="script text-2xl text-red">Hungry already?</p>
          <h2 className="mt-1 text-3xl uppercase text-navy sm:text-4xl">Order Your Pickup Now</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground">
            Call or WhatsApp us on {site.phoneDisplay}, or browse the full menu and send your order in
            a couple of taps.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild variant="red" size="lg" className="font-extrabold uppercase">
              <a href={`tel:+${site.phoneIntl}`}>
                <Phone className="size-4" /> Call Now
              </a>
            </Button>
            <Button asChild variant="navy" size="lg" className="font-extrabold uppercase">
              <a href={waLink("Hi American Cafe! I'd like to place a pickup order.")} target="_blank" rel="noreferrer">
                <WhatsAppIcon className="size-4" /> WhatsApp
              </a>
            </Button>
            <Button asChild variant="outlineNavy" size="lg" className="font-extrabold uppercase">
              <a href={site.instagramUrl} target="_blank" rel="noreferrer">
                <Instagram className="size-4" /> Instagram
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
