"use client";

import { Heart } from "lucide-react";
import { useWishlist } from "@/store/wishlist";
import { useHydrated } from "@/hooks/use-hydrated";
import { cn } from "@/lib/utils";

export function WishlistButton({
  slug,
  className,
  size = 18,
}: {
  slug: string;
  className?: string;
  size?: number;
}) {
  const toggle = useWishlist((s) => s.toggle);
  const ids = useWishlist((s) => s.ids);
  const hydrated = useHydrated();
  const active = hydrated && ids.includes(slug);

  return (
    <button
      type="button"
      aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
      aria-pressed={active}
      onClick={(e) => {
        e.preventDefault();
        toggle(slug);
      }}
      className={cn(
        "grid place-items-center transition-colors",
        active ? "text-gold" : "text-foreground/70 hover:text-foreground",
        className,
      )}
    >
      <Heart
        style={{ width: size, height: size }}
        className={active ? "fill-gold" : ""}
        strokeWidth={1.4}
      />
    </button>
  );
}
