"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem } from "@/types";

/** A coupon validated against the database (see `validateCouponAction`). */
export interface AppliedCoupon {
  code: string;
  type: "percentage" | "fixed";
  value: number;
}

interface CartState {
  items: CartItem[];
  giftWrap: boolean;
  coupon: AppliedCoupon | null;
  addItem: (item: CartItem) => void;
  removeItem: (productId: string, variantId: string) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  setGiftWrap: (value: boolean) => void;
  setCoupon: (coupon: AppliedCoupon | null) => void;
  clear: () => void;
  subtotal: () => number;
  count: () => number;
}

export const GIFT_WRAP_PRICE = 750;

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      giftWrap: false,
      coupon: null,
      addItem: (item) =>
        set((state) => {
          const existing = state.items.find(
            (i) => i.productId === item.productId && i.variantId === item.variantId,
          );
          if (existing) {
            return {
              items: state.items.map((i) =>
                i === existing ? { ...i, quantity: i.quantity + item.quantity } : i,
              ),
            };
          }
          return { items: [...state.items, item] };
        }),
      removeItem: (productId, variantId) =>
        set((state) => ({
          items: state.items.filter(
            (i) => !(i.productId === productId && i.variantId === variantId),
          ),
        })),
      updateQuantity: (productId, variantId, quantity) =>
        set((state) => ({
          items: state.items
            .map((i) =>
              i.productId === productId && i.variantId === variantId
                ? { ...i, quantity: Math.max(0, quantity) }
                : i,
            )
            .filter((i) => i.quantity > 0),
        })),
      setGiftWrap: (value) => set({ giftWrap: value }),
      setCoupon: (coupon) => set({ coupon }),
      clear: () => set({ items: [], giftWrap: false, coupon: null }),
      subtotal: () => get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
      count: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    { name: "alkama-cart" },
  ),
);

/** Compute the discount amount for an applied coupon against a subtotal. */
export function couponDiscount(coupon: AppliedCoupon | null, subtotal: number): number {
  if (!coupon) return 0;
  return coupon.type === "percentage"
    ? Math.round((subtotal * coupon.value) / 100)
    : Math.min(coupon.value, subtotal);
}
