"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Minus, Plus, Share2, Truck, RotateCcw, ShieldCheck, Check } from "lucide-react";
import type { Product } from "@/types";
import { Button } from "@/components/ui/button";
import { Rating } from "@/components/ui/rating";
import { WishlistButton } from "@/components/features/wishlist-button";
import { useCart } from "@/store/cart";
import { useUI } from "@/store/ui";
import { formatPrice, cn } from "@/lib/utils";

export function PurchasePanel({ product }: { product: Product }) {
  const router = useRouter();
  const addItem = useCart((s) => s.addItem);
  const openCart = useUI((s) => s.open);
  const [variantId, setVariantId] = useState(product.variants[0]?.id ?? "default");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [copied, setCopied] = useState(false);

  const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];
  const discount = product.compareAtPrice
    ? Math.round((1 - product.price / product.compareAtPrice) * 100)
    : 0;

  const buildItem = () => ({
    productId: product.id,
    slug: product.slug,
    name: product.name,
    image: product.images[0].src,
    price: product.price,
    variantId: variant?.id ?? "default",
    variantLabel: variant?.label ?? "One size",
    quantity: qty,
  });

  const add = (open = true) => {
    addItem(buildItem());
    if (open) {
      openCart("cart");
      setAdded(true);
      setTimeout(() => setAdded(false), 1800);
    }
  };

  const buyNow = () => {
    add(false);
    router.push("/checkout");
  };

  const share = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    if (navigator.share) {
      try {
        await navigator.share({ title: product.name, url });
      } catch {
        /* cancelled */
      }
    } else {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="lg:sticky lg:top-32">
      <p className="text-[0.65rem] uppercase tracking-[0.22em] text-gold">{product.craft}</p>
      <h1 className="mt-2 font-serif text-3xl leading-tight md:text-4xl">{product.name}</h1>

      <div className="mt-3 flex items-center gap-4">
        <Rating value={product.rating} count={product.reviewCount} />
        <a href="#reviews" className="text-xs text-muted underline-offset-4 hover:underline">
          Read reviews
        </a>
      </div>

      <div className="mt-5 flex items-baseline gap-3">
        <span className="font-serif text-2xl">{formatPrice(product.price)}</span>
        {product.compareAtPrice && (
          <>
            <span className="text-base text-muted line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
            <span className="bg-walnut px-2 py-0.5 text-[0.6rem] uppercase tracking-widest text-white">
              Save {discount}%
            </span>
          </>
        )}
      </div>
      <p className="mt-1 text-xs text-muted">Inclusive of all taxes · Duties calculated at checkout</p>

      <p className="mt-6 max-w-md leading-relaxed text-muted">{product.shortDescription}</p>

      {/* Variants */}
      {product.variants.length > 1 && (
        <div className="mt-8">
          <div className="flex items-center justify-between">
            <p className="eyebrow">Colour</p>
            <span className="text-xs text-muted">{variant?.label}</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-3">
            {product.variants.map((v) => (
              <button
                key={v.id}
                disabled={!v.available}
                onClick={() => setVariantId(v.id)}
                aria-label={v.label}
                aria-pressed={variantId === v.id}
                className={cn(
                  "relative h-9 w-9 rounded-full ring-offset-2 ring-offset-background transition disabled:cursor-not-allowed disabled:opacity-30",
                  variantId === v.id ? "ring-2 ring-gold" : "ring-1 ring-border hover:ring-foreground",
                )}
                style={{ backgroundColor: v.swatch }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Quantity + availability */}
      <div className="mt-8 flex items-center gap-6">
        <div className="flex items-center border border-border">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease" className="grid h-11 w-11 place-items-center hover:bg-surface-muted">
            <Minus className="h-4 w-4" />
          </button>
          <span className="w-10 text-center tabular-nums">{qty}</span>
          <button onClick={() => setQty((q) => q + 1)} aria-label="Increase" className="grid h-11 w-11 place-items-center hover:bg-surface-muted">
            <Plus className="h-4 w-4" />
          </button>
        </div>
        <span className="flex items-center gap-2 text-sm text-forest">
          <span className="h-1.5 w-1.5 rounded-full bg-forest" />
          {product.available ? "In stock · ready to ship" : "Made to order"}
        </span>
      </div>

      {/* Actions */}
      <div className="mt-6 space-y-3">
        <Button className="w-full" size="lg" onClick={() => add(true)}>
          {added ? (
            <>
              <Check className="h-4 w-4" /> Added to bag
            </>
          ) : (
            "Add to Bag"
          )}
        </Button>
        <div className="flex gap-3">
          <Button variant="gold" size="lg" className="flex-1" onClick={buyNow}>
            Buy Now
          </Button>
          <Button variant="outline" size="lg" className="aspect-square px-0" onClick={share} aria-label="Share">
            {copied ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
          </Button>
          <div className="grid aspect-square w-14 place-items-center border border-foreground/30">
            <WishlistButton slug={product.slug} />
          </div>
        </div>
      </div>

      {/* Reassurance */}
      <ul className="mt-8 space-y-3 border-t border-border pt-6 text-sm text-muted">
        <li className="flex items-center gap-3">
          <Truck className="h-4 w-4 text-gold" strokeWidth={1.4} />
          Complimentary insured delivery in 5–9 days
        </li>
        <li className="flex items-center gap-3">
          <RotateCcw className="h-4 w-4 text-gold" strokeWidth={1.4} />
          14-day returns &amp; exchanges
        </li>
        <li className="flex items-center gap-3">
          <ShieldCheck className="h-4 w-4 text-gold" strokeWidth={1.4} />
          GI-certified, signed by {product.craftingTime === "Assembled to order" ? "its maker" : "the artisan"}
        </li>
      </ul>
    </div>
  );
}
