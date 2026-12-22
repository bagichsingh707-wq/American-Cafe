import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Product photo with lazy loading, hover zoom and a branded fallback for
 * items whose photo has not been generated yet.
 */
export function FoodImage({
  src,
  alt,
  label,
  className,
  ratio = "aspect-[4/3]",
}: {
  src: string;
  alt: string;
  label: string;
  className?: string;
  ratio?: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={cn("relative overflow-hidden bg-navy", ratio, className)}>
      {failed ? (
        <div className="flex size-full items-center justify-center bg-gradient-to-br from-navy via-navy to-red/50 p-3 text-center">
          <span className="font-display text-sm leading-tight text-navy-foreground/85 uppercase">
            {label}
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/45 via-transparent to-transparent" />
    </div>
  );
}
