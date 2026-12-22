import { Link } from "@tanstack/react-router";
import logoAsset from "@/assets/logo.png";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn("flex shrink-0 items-center", className)} aria-label="American Cafe home">
      <img
        src={logoAsset}
        alt="American Cafe logo"
        width={915}
        height={780}
        className="h-11 w-auto sm:h-14"
      />
    </Link>
  );
}

export function VegBadge({ veg }: { veg: boolean }) {
  return (
    <span
      title={veg ? "Vegetarian" : "Non-Vegetarian"}
      className={cn(
        "inline-flex size-4 shrink-0 items-center justify-center rounded-[3px] border-2",
        veg ? "border-veg" : "border-nonveg",
      )}
    >
      <span className={cn("size-1.5 rounded-full", veg ? "bg-veg" : "bg-nonveg")} />
    </span>
  );
}

export function SectionHeading({
  kicker,
  title,
  subtitle,
  light,
}: {
  kicker?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {kicker ? (
        <p className={cn("script text-2xl", light ? "text-gold" : "text-red")}>{kicker}</p>
      ) : null}
      <h2
        className={cn(
          "mt-1 text-3xl uppercase sm:text-4xl md:text-5xl",
          light ? "text-navy-foreground" : "text-navy",
        )}
      >
        {title}
      </h2>
      <div className="mx-auto mt-4 flex items-center justify-center gap-1.5">
        <span className="h-1 w-10 rounded-full bg-red" />
        <span className="h-1 w-4 rounded-full bg-gold" />
        <span className="h-1 w-10 rounded-full bg-navy/40" />
      </div>
      {subtitle ? (
        <p className={cn("mt-4 text-sm sm:text-base", light ? "text-navy-foreground/75" : "text-muted-foreground")}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
