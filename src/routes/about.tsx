import { createFileRoute } from "@tanstack/react-router";
import { CookingPot, Leaf, Sparkles, Store } from "lucide-react";
import cafeImg from "@/assets/cafe-interior.jpg";
import { SectionHeading } from "@/components/brand";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — American Cafe" },
      {
        name: "description",
        content:
          "American Cafe serves hot, fresh and flavourful comfort food — burgers, pizzas, wraps, sandwiches, chicken, shakes and mojitos, prepared fresh for pickup.",
      },
      { property: "og:title", content: "About American Cafe" },
      {
        property: "og:description",
        content: "Fresh Food. Great Taste. Good Vibes. Veg and non-veg comfort food under one roof.",
      },
    ],
  }),
  component: AboutPage,
});

const values = [
  { icon: CookingPot, title: "Freshly Prepared", text: "Food prepared fresh for your order." },
  { icon: Leaf, title: "Veg & Non-Veg", text: "A wide variety for every preference." },
  { icon: Sparkles, title: "Great Taste", text: "Burgers, pizzas, wraps, chicken and more." },
  { icon: Store, title: "Easy Pickup", text: "Order online and collect from the cafe." },
];

function AboutPage() {
  return (
    <div className="pb-16">
      <section className="bg-navy py-12 text-center">
        <p className="script text-2xl text-gold">Good food, good vibes</p>
        <h1 className="mt-1 text-4xl uppercase text-navy-foreground sm:text-5xl">
          About American Cafe
        </h1>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 sm:px-6 md:grid-cols-2">
        <img
          src={cafeImg}
          alt="Guests enjoying burgers and shakes inside American Cafe"
          loading="lazy"
          width={1200}
          height={900}
          className="w-full rounded-3xl object-cover shadow-[var(--shadow-lift)]"
        />
        <div>
          <h2 className="text-3xl uppercase text-navy sm:text-4xl">Serving food that hits different</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            American Cafe is all about serving hot, fresh and flavourful food that hits different.
            From loaded burgers and cheesy pizzas to wraps, sandwiches, crispy chicken, shakes and
            refreshing mojitos, we bring together a wide variety of comfort food under one roof.
          </p>
          <p className="script mt-6 text-3xl text-red">Fresh Food. Great Taste. Good Vibes.</p>
        </div>
      </section>

      <section className="bg-cream py-14">
        <SectionHeading kicker="Why choose us" title="Why American Cafe" />
        <div className="mx-auto mt-10 grid max-w-6xl gap-5 px-5 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {values.map((v) => (
            <div
              key={v.title}
              className="rounded-3xl border border-border bg-card p-6 text-center shadow-[var(--shadow-card)]"
            >
              <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-navy text-navy-foreground">
                <v.icon className="size-6" />
              </span>
              <h3 className="mt-4 text-lg uppercase text-navy">{v.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
