import { useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { VegBadge } from "@/components/brand";
import { FoodImage } from "@/components/food-image";
import { useCart } from "@/lib/cart";
import { currency } from "@/data/site";
import { altFor, type MenuItem, type PizzaItem } from "@/data/menu";
import { cn } from "@/lib/utils";

export function ItemCard({ item }: { item: MenuItem }) {
  const { add } = useCart();
  const [variantIdx, setVariantIdx] = useState(0);
  const variant = item.variants?.[variantIdx];
  const price = variant ? variant.price : (item.price ?? 0);

  const onAdd = () => {
    add({
      id: variant ? `${item.id}-${variant.label}` : item.id,
      name: item.name,
      price,
      veg: item.veg,
      ...(variant ? { note: variant.label } : {}),
    });
    toast.success(`${item.name} added to cart`);
  };

  return (
    <article className="group flex flex-col justify-between gap-3 overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
      <FoodImage src={item.image} alt={altFor(item.name)} label={item.name} />
      <div className="min-w-0 px-4">
        <div className="flex items-start gap-2">
          <VegBadge veg={item.veg} />
          <h3 className="min-w-0 font-sans text-base leading-tight font-extrabold text-navy">
            {item.name}
          </h3>
        </div>
        {item.description ? (
          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{item.description}</p>
        ) : null}
        {item.variants && item.variants.length > 1 ? (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {item.variants.map((v, i) => (
              <button
                key={v.label}
                type="button"
                onClick={() => setVariantIdx(i)}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-[11px] font-bold transition-colors",
                  i === variantIdx
                    ? "border-red bg-red text-red-foreground"
                    : "border-border text-muted-foreground hover:border-red/50",
                )}
              >
                {v.label}
              </button>
            ))}
          </div>
        ) : item.variants?.length === 1 ? (
          <p className="mt-2 text-[11px] font-bold text-muted-foreground">{item.variants[0]!.label}</p>
        ) : null}
      </div>
      <div className="flex items-center justify-between gap-3 px-4 pb-4">
        <span className="font-display text-xl text-red">{currency(price)}</span>
        <Button variant="navy" size="sm" onClick={onAdd} className="rounded-full">
          <Plus /> Add
        </Button>
      </div>
    </article>
  );
}

const SIZES = [
  { key: "small", label: "Small" },
  { key: "medium", label: "Medium" },
  { key: "large", label: "Large" },
] as const;

export function PizzaCard({ pizza }: { pizza: PizzaItem }) {
  const { add } = useCart();
  const [size, setSize] = useState<(typeof SIZES)[number]["key"]>("medium");
  const price = pizza.sizes[size];

  return (
    <article className="group flex flex-col justify-between gap-3 overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
      <FoodImage src={pizza.image} alt={altFor(pizza.name)} label={pizza.name} />
      <div className="px-4">
        <div className="flex items-start gap-2">
          <VegBadge veg={pizza.veg} />
          <h3 className="min-w-0 font-sans text-base leading-tight font-extrabold text-navy">
            {pizza.name}
          </h3>
        </div>
        {pizza.description ? (
          <p className="mt-1.5 text-xs text-muted-foreground">{pizza.description}</p>
        ) : null}
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {SIZES.map((s) => (
            <button
              key={s.key}
              type="button"
              onClick={() => setSize(s.key)}
              className={cn(
                "rounded-xl border px-1 py-1.5 text-center transition-colors",
                size === s.key ? "border-navy bg-navy text-navy-foreground" : "border-border hover:border-navy/40",
              )}
            >
              <span className="block text-[10px] font-bold uppercase opacity-80">{s.label}</span>
              <span className="block text-xs font-extrabold">{currency(pizza.sizes[s.key])}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 px-4 pb-4">
        <span className="font-display text-xl text-red">{currency(price)}</span>
        <Button
          variant="red"
          size="sm"
          className="rounded-full"
          onClick={() => {
            add({
              id: `${pizza.id}-${size}`,
              name: `${pizza.name}`,
              note: SIZES.find((s) => s.key === size)!.label,
              price,
              veg: pizza.veg,
            });
            toast.success(`${pizza.name} (${size}) added to cart`);
          }}
        >
          <Plus /> Add
        </Button>
      </div>
    </article>
  );
}
