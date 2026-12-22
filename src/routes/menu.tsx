import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SectionHeading } from "@/components/brand";
import { ItemCard, PizzaCard } from "@/components/menu-cards";
import { categories, itemsByCategory, nonVegPizzas, vegPizzas } from "@/data/menu";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — American Cafe | Burgers, Pizza, Wraps & Chicken" },
      {
        name: "description",
        content:
          "Browse the full American Cafe menu: veg and non-veg burgers, pizzas, wraps, sandwiches, fries, chicken, pasta, shakes, mojitos and coffee. Order online for pickup.",
      },
      { property: "og:title", content: "Menu — American Cafe" },
      {
        property: "og:description",
        content: "Full veg and non-veg menu with live prices. Order online for quick pickup.",
      },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const [filter, setFilter] = useState<"all" | "veg" | "nonveg">("all");

  const visible = categories.filter(
    (c) => filter === "all" || (filter === "veg" ? c.veg : !c.veg),
  );

  return (
    <div className="pb-16">
      <section className="bg-navy py-12 text-center">
        <p className="script text-2xl text-gold">Taste that hits different</p>
        <h1 className="mt-1 text-4xl uppercase text-navy-foreground sm:text-5xl">Our Full Menu</h1>
        <p className="mx-auto mt-3 max-w-xl px-5 text-sm text-navy-foreground/75">
          {site.pickupOnlyNotice}
        </p>
      </section>

      <div className="sticky top-16 z-40 border-b border-border bg-background/95 py-3 backdrop-blur-md sm:top-20">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 sm:px-6">
          {(["all", "veg", "nonveg"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={cn(
                "shrink-0 rounded-full border-2 px-4 py-1.5 text-xs font-extrabold uppercase transition-colors",
                filter === f
                  ? "border-red bg-red text-red-foreground"
                  : "border-border text-navy hover:border-red/50",
              )}
            >
              {f === "all" ? "All" : f === "veg" ? "Veg" : "Non-Veg"}
            </button>
          ))}
          <span className="mx-1 w-px shrink-0 bg-border" />
          {visible.map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              className="shrink-0 rounded-full border-2 border-border px-4 py-1.5 text-xs font-extrabold whitespace-nowrap text-navy uppercase transition-colors hover:border-navy"
            >
              {c.emoji} {c.label}
            </a>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6">
        {visible.map((c) => (
          <section key={c.id} id={c.id} className="scroll-mt-40">
            <div className="mb-5 flex items-center gap-3">
              <span className="text-2xl" aria-hidden="true">
                {c.emoji}
              </span>
              <h2 className="text-2xl uppercase text-navy sm:text-3xl">{c.label}</h2>
              <span className="h-1 flex-1 rounded-full bg-gradient-to-r from-red/60 to-transparent" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {c.id === "veg-pizza"
                ? vegPizzas.map((p) => <PizzaCard key={p.id} pizza={p} />)
                : c.id === "nv-pizza"
                  ? nonVegPizzas.map((p) => <PizzaCard key={p.id} pizza={p} />)
                  : itemsByCategory(c.id).map((i) => <ItemCard key={i.id} item={i} />)}
            </div>
          </section>
        ))}
      </div>

      <div className="mx-auto max-w-3xl px-5">
        <SectionHeading
          title="Order Online. Pick Up Fresh."
          subtitle={`Estimated preparation time: ${site.prepTimeMin}–${site.prepTimeMax} minutes. Place your order online and collect it at American Cafe.`}
        />
      </div>
    </div>
  );
}
