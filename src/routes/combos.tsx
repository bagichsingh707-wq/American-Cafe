import { createFileRoute } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { SectionHeading, VegBadge } from "@/components/brand";
import { FoodImage } from "@/components/food-image";
import { altFor, combos } from "@/data/menu";
import { currency, site } from "@/data/site";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/combos")({
  head: () => ({
    meta: [
      { title: "Combos & Offers — American Cafe" },
      {
        name: "description",
        content:
          "American Cafe combo deals: burger combos, pizza combos, family feast and the Tuesday & Friday buy 1 medium pizza get 1 free offer. Order for pickup.",
      },
      { property: "og:title", content: "Combos & Offers — American Cafe" },
      {
        property: "og:description",
        content: "Value combos for one, two or the whole family. Pickup only.",
      },
    ],
  }),
  component: CombosPage,
});

function CombosPage() {
  const { add } = useCart();

  return (
    <div className="pb-16">
      <section className="bg-navy py-12 text-center">
        <p className="script text-2xl text-gold">More food, better value</p>
        <h1 className="mt-1 text-4xl uppercase text-navy-foreground sm:text-5xl">
          American Cafe Combos
        </h1>
      </section>

      <div className="mx-auto grid max-w-7xl gap-5 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        {combos.map((c) => (
          <article
            key={c.id}
            className="group relative flex flex-col justify-between gap-4 overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-card)] transition-transform duration-300 hover:-translate-y-1.5"
          >
            <FoodImage src={c.image} alt={altFor(c.name)} label={c.name} ratio="aspect-[16/9]" />
            {c.badge ? (
              <span className="absolute top-3 left-3 w-fit rounded-full bg-gold px-3 py-1 text-[10px] font-extrabold tracking-wider text-gold-foreground uppercase">
                {c.badge}
              </span>
            ) : null}
            <div className="px-6">
              <div className="flex items-center gap-2">
                <VegBadge veg={c.veg} />
                <h2 className="text-xl uppercase text-navy">{c.name}</h2>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{c.items}</p>
            </div>
            <div className="flex items-center justify-between gap-3 px-6 pb-6">
              <div>
                <span className="font-display text-3xl text-red">{currency(c.price)}</span>
                <p className="text-[10px] text-muted-foreground">Indicative price — confirm at cafe</p>
              </div>
              <Button
                variant="navy"
                className="rounded-full font-extrabold"
                onClick={() => {
                  add({ id: c.id, name: c.name, price: c.price, veg: c.veg, note: c.items });
                  toast.success(`${c.name} added to cart`);
                }}
              >
                <Plus /> Add
              </Button>
            </div>
          </article>
        ))}
      </div>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-3xl bg-red px-6 py-12 text-center text-red-foreground shadow-[var(--shadow-red)]">
          <p className="script text-2xl text-gold">{site.offer.note}</p>
          <h2 className="mt-2 text-3xl uppercase sm:text-5xl">{site.offer.title}</h2>
          <p className="mt-4 font-display text-4xl sm:text-6xl">{site.offer.headline}</p>
          <p className="mx-auto mt-4 max-w-lg text-sm opacity-90">
            Offer available on selected days at the cafe. Mention the offer when you place your
            pickup order.
          </p>
        </div>
      </section>

      <div className="mx-auto mt-14 max-w-3xl px-5">
        <SectionHeading
          title="Pickup Only"
          subtitle="Order online, we prepare your food fresh, and you collect it from American Cafe. We currently do not offer home delivery."
        />
      </div>
    </div>
  );
}
