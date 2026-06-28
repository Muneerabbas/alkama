"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { useCart } from "@/store/cart";
import { useUI } from "@/store/ui";
import type { Product } from "@/types";

interface Props extends ButtonProps {
  product: Product;
  variantId?: string;
  quantity?: number;
  openCart?: boolean;
  label?: string;
}

export function AddToCartButton({
  product,
  variantId,
  quantity = 1,
  openCart = true,
  label = "Add to Bag",
  children,
  ...rest
}: Props) {
  const addItem = useCart((s) => s.addItem);
  const open = useUI((s) => s.open);
  const [added, setAdded] = useState(false);

  const variant =
    product.variants.find((v) => v.id === variantId) ?? product.variants[0];

  const handle = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0].src,
      price: product.price,
      variantId: variant?.id ?? "default",
      variantLabel: variant?.label ?? "One size",
      quantity,
    });
    setAdded(true);
    if (openCart) open("cart");
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <Button onClick={handle} {...rest}>
      {added ? (
        <>
          <Check className="h-4 w-4" /> Added
        </>
      ) : (
        children ?? label
      )}
    </Button>
  );
}
