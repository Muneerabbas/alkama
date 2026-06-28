"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { Plus } from "lucide-react";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { WishlistButton } from "./wishlist-button";
import { useCart } from "@/store/cart";
import { useUI } from "@/store/ui";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const addItem = useCart((s) => s.addItem);
  const openCart = useUI((s) => s.open);
  const hasHover = product.images.length > 1;

  const quickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    const variant = product.variants[0];
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0].src,
      price: product.price,
      variantId: variant?.id ?? "default",
      variantLabel: variant?.label ?? "One size",
      quantity: 1,
    });
    openCart("cart");
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: (index % 4) * 0.06 }}
      className="group relative"
    >
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-surface-muted">
          <Image
            src={product.images[0].src}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-opacity duration-700 group-hover:opacity-0"
          />
          {hasHover && (
            <Image
              src={product.images[1].src}
              alt={`${product.name} alternate view`}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover opacity-0 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
            />
          )}

          {/* Badges */}
          <div className="absolute left-3 top-3 flex flex-col gap-1.5">
            {product.compareAtPrice && (
              <span className="bg-walnut px-2.5 py-1 text-[0.6rem] uppercase tracking-widest text-white">
                Atelier price
              </span>
            )}
            {product.bestSeller && (
              <span className="bg-background/90 px-2.5 py-1 text-[0.6rem] uppercase tracking-widest text-foreground backdrop-blur">
                Best seller
              </span>
            )}
            {product.newArrival && !product.bestSeller && (
              <span className="bg-forest px-2.5 py-1 text-[0.6rem] uppercase tracking-widest text-white">
                New
              </span>
            )}
          </div>

          {/* Wishlist */}
          <div className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-background/80 opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
            <WishlistButton slug={product.slug} size={16} />
          </div>

          {/* Quick add */}
          <button
            type="button"
            onClick={quickAdd}
            className="absolute inset-x-3 bottom-3 flex translate-y-3 items-center justify-center gap-2 bg-foreground/95 py-3 text-[0.65rem] uppercase tracking-[0.18em] text-background opacity-0 backdrop-blur transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 hover:bg-walnut"
          >
            <Plus className="h-3.5 w-3.5" /> Quick add
          </button>
        </div>
      </Link>

      <div className="mt-4 space-y-1">
        <p className="text-[0.65rem] uppercase tracking-[0.18em] text-gold">{product.craft}</p>
        <Link
          href={`/product/${product.slug}`}
          className="block font-display text-lg leading-tight transition-colors hover:text-gold"
        >
          {product.name}
        </Link>
        <div className="flex items-center gap-2">
          <span className="text-sm tabular-nums">{formatPrice(product.price)}</span>
          {product.compareAtPrice && (
            <span className="text-xs text-muted line-through tabular-nums">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
