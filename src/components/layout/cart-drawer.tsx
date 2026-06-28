"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2, Gift, ShoppingBag } from "lucide-react";
import { Drawer } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { useUI } from "@/store/ui";
import { useCart, GIFT_WRAP_PRICE, couponDiscount } from "@/store/cart";
import { validateCouponAction } from "@/actions/coupons";
import { formatPrice } from "@/lib/utils";
import { useHydrated } from "@/hooks/use-hydrated";

const FREE_SHIPPING_THRESHOLD = 25000;

export function CartDrawer() {
  const drawer = useUI((s) => s.drawer);
  const close = useUI((s) => s.close);
  const hydrated = useHydrated();
  const {
    items,
    giftWrap,
    coupon,
    updateQuantity,
    removeItem,
    setGiftWrap,
    setCoupon,
  } = useCart();

  const [code, setCode] = useState("");
  const [couponError, setCouponError] = useState<string | null>(null);
  const [applying, startApply] = useTransition();

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const discount = couponDiscount(coupon, subtotal);
  const wrap = giftWrap ? GIFT_WRAP_PRICE : 0;
  const total = subtotal - discount + wrap;
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <Drawer open={drawer === "cart"} onClose={close} title="Your Atelier Bag">
      {!hydrated ? null : items.length === 0 ? (
        <EmptyState onClose={close} />
      ) : (
        <>
          {/* Free shipping progress */}
          <div className="border-b border-border px-6 py-4">
            <p className="text-xs text-muted">
              {remaining > 0 ? (
                <>
                  Add <strong className="text-foreground">{formatPrice(remaining)}</strong>{" "}
                  for complimentary shipping
                </>
              ) : (
                <span className="text-forest">You&apos;ve unlocked complimentary shipping</span>
              )}
            </p>
            <div className="mt-2 h-px w-full bg-border">
              <div
                className="h-px bg-gold transition-all duration-700"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Items */}
          <ul className="flex-1 divide-y divide-border overflow-y-auto px-6">
            {items.map((item) => (
              <li key={item.productId + item.variantId} className="flex gap-4 py-5">
                <Link
                  href={`/product/${item.slug}`}
                  onClick={close}
                  className="relative aspect-[3/4] w-20 shrink-0 overflow-hidden bg-surface-muted"
                >
                  <Image src={item.image} alt={item.name} fill sizes="80px" className="object-cover" />
                </Link>
                <div className="flex flex-1 flex-col">
                  <div className="flex justify-between gap-2">
                    <Link
                      href={`/product/${item.slug}`}
                      onClick={close}
                      className="font-display text-lg leading-tight hover:text-gold"
                    >
                      {item.name}
                    </Link>
                    <button
                      type="button"
                      aria-label="Remove"
                      onClick={() => removeItem(item.productId, item.variantId)}
                      className="text-muted transition-colors hover:text-foreground"
                    >
                      <Trash2 className="h-4 w-4" strokeWidth={1.4} />
                    </button>
                  </div>
                  <p className="mt-0.5 text-xs text-muted">{item.variantLabel}</p>
                  <div className="mt-auto flex items-center justify-between pt-3">
                    <div className="flex items-center border border-border">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() =>
                          updateQuantity(item.productId, item.variantId, item.quantity - 1)
                        }
                        className="grid h-8 w-8 place-items-center hover:bg-surface-muted"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-8 text-center text-sm tabular-nums">{item.quantity}</span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() =>
                          updateQuantity(item.productId, item.variantId, item.quantity + 1)
                        }
                        className="grid h-8 w-8 place-items-center hover:bg-surface-muted"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <span className="text-sm tabular-nums">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {/* Summary */}
          <div className="space-y-4 border-t border-border px-6 py-5">
            <label className="flex cursor-pointer items-center justify-between">
              <span className="flex items-center gap-2 text-sm">
                <Gift className="h-4 w-4 text-gold" strokeWidth={1.4} />
                Walnut-box gift wrap
              </span>
              <span className="flex items-center gap-3">
                <span className="text-xs text-muted">{formatPrice(GIFT_WRAP_PRICE)}</span>
                <input
                  type="checkbox"
                  checked={giftWrap}
                  onChange={(e) => setGiftWrap(e.target.checked)}
                  className="h-4 w-4 accent-gold"
                />
              </span>
            </label>

            <div className="flex gap-2">
              <input
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  setCouponError(null);
                }}
                placeholder="Promo code"
                className="h-10 flex-1 border border-border bg-background px-3 text-sm outline-none focus:border-gold"
              />
              <Button
                variant="outline"
                size="sm"
                disabled={applying || !code.trim()}
                onClick={() =>
                  startApply(async () => {
                    const res = await validateCouponAction(code, subtotal);
                    if (res.ok && res.code && res.type) {
                      setCoupon({ code: res.code, type: res.type, value: res.value! });
                      setCouponError(null);
                      setCode("");
                    } else {
                      setCoupon(null);
                      setCouponError(res.message);
                    }
                  })
                }
              >
                {applying ? "…" : "Apply"}
              </Button>
            </div>
            {couponError && <p className="text-xs text-red-500">{couponError}</p>}
            {coupon && (
              <p className="flex items-center justify-between text-xs text-forest">
                <span>Code {coupon.code} applied.</span>
                <button onClick={() => setCoupon(null)} className="underline hover:no-underline">
                  Remove
                </button>
              </p>
            )}

            <dl className="space-y-1.5 text-sm">
              <Row label="Subtotal" value={formatPrice(subtotal)} />
              {discount > 0 && <Row label="Discount" value={`– ${formatPrice(discount)}`} accent />}
              {wrap > 0 && <Row label="Gift wrap" value={formatPrice(wrap)} />}
              <Row label="Shipping" value={remaining > 0 ? "Calculated at checkout" : "Complimentary"} />
              <div className="flex justify-between border-t border-border pt-3 font-serif text-base">
                <dt>Total</dt>
                <dd className="tabular-nums">{formatPrice(total)}</dd>
              </div>
            </dl>

            <Button asChild className="w-full" size="lg">
              <Link href="/checkout" onClick={close}>
                Proceed to Checkout
              </Link>
            </Button>
          </div>
        </>
      )}
    </Drawer>
  );
}

function Row({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex justify-between">
      <dt className="text-muted">{label}</dt>
      <dd className={accent ? "text-forest tabular-nums" : "tabular-nums"}>{value}</dd>
    </div>
  );
}

function EmptyState({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
      <ShoppingBag className="h-10 w-10 text-sand" strokeWidth={1} />
      <div>
        <p className="font-serif text-xl">Your bag is empty</p>
        <p className="mt-2 text-sm text-muted">
          Discover shawls and objects made entirely by hand.
        </p>
      </div>
      <Button asChild variant="outline">
        <Link href="/shop" onClick={onClose}>
          Explore the Atelier
        </Link>
      </Button>
    </div>
  );
}
