"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, X } from "lucide-react";
import { Drawer } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { useUI } from "@/store/ui";
import { useWishlist } from "@/store/wishlist";
import { useCatalog } from "@/components/providers/catalog-provider";
import { formatPrice } from "@/lib/utils";
import { useHydrated } from "@/hooks/use-hydrated";

export function WishlistDrawer() {
  const drawer = useUI((s) => s.drawer);
  const close = useUI((s) => s.close);
  const { ids, toggle } = useWishlist();
  const { getBySlug } = useCatalog();
  const hydrated = useHydrated();

  const items = ids.map(getBySlug).filter(Boolean);

  return (
    <Drawer open={drawer === "wishlist"} onClose={close} title="Wishlist">
      {!hydrated ? null : items.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
          <Heart className="h-10 w-10 text-sand" strokeWidth={1} />
          <p className="font-serif text-xl">No saved pieces yet</p>
          <p className="text-sm text-muted">Tap the heart on any piece to keep it here.</p>
          <Button asChild variant="outline">
            <Link href="/shop" onClick={close}>
              Browse the Atelier
            </Link>
          </Button>
        </div>
      ) : (
        <ul className="flex-1 divide-y divide-border overflow-y-auto px-6">
          {items.map((p) => (
            <li key={p!.slug} className="flex gap-4 py-5">
              <Link
                href={`/product/${p!.slug}`}
                onClick={close}
                className="relative aspect-[3/4] w-20 shrink-0 overflow-hidden bg-surface-muted"
              >
                <Image src={p!.images[0].src} alt={p!.name} fill sizes="80px" className="object-cover" />
              </Link>
              <div className="flex flex-1 flex-col">
                <div className="flex justify-between gap-2">
                  <Link
                    href={`/product/${p!.slug}`}
                    onClick={close}
                    className="font-display text-lg leading-tight hover:text-gold"
                  >
                    {p!.name}
                  </Link>
                  <button
                    type="button"
                    aria-label="Remove from wishlist"
                    onClick={() => toggle(p!.slug)}
                    className="text-muted hover:text-foreground"
                  >
                    <X className="h-4 w-4" strokeWidth={1.4} />
                  </button>
                </div>
                <p className="mt-1 text-sm text-muted">{formatPrice(p!.price)}</p>
                <Button asChild variant="link" size="sm" className="mt-auto self-start">
                  <Link href={`/product/${p!.slug}`} onClick={close}>
                    View piece
                  </Link>
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Drawer>
  );
}
