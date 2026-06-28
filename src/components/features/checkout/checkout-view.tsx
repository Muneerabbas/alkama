"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Lock, Check, Truck, Zap } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useCart, GIFT_WRAP_PRICE, couponDiscount } from "@/store/cart";
import { useHydrated } from "@/hooks/use-hydrated";
import { placeOrder } from "@/actions/checkout";
import { formatPrice, cn } from "@/lib/utils";

const schema = z.object({
  email: z.string().email("Enter a valid email"),
  firstName: z.string().min(1, "Required"),
  lastName: z.string().min(1, "Required"),
  address: z.string().min(4, "Enter your address"),
  city: z.string().min(2, "Required"),
  postalCode: z.string().min(3, "Required"),
  country: z.string().min(2, "Required"),
  phone: z.string().min(6, "Enter a phone number"),
  shipping: z.enum(["standard", "express"]),
});
type FormValues = z.infer<typeof schema>;

const SHIPPING = { standard: 0, express: 1500 };
const field =
  "w-full border border-border bg-background px-3.5 py-3 text-sm outline-none transition-colors focus:border-gold";

export function CheckoutView() {
  const hydrated = useHydrated();
  const { items, giftWrap, coupon, clear } = useCart();
  const [pending, startTransition] = useTransition();
  const [order, setOrder] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { shipping: "standard", country: "India" },
  });

  const shippingMethod = watch("shipping");
  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const discount = couponDiscount(coupon, subtotal);
  const wrap = giftWrap ? GIFT_WRAP_PRICE : 0;
  const ship = SHIPPING[shippingMethod] ?? 0;
  const total = subtotal - discount + wrap + ship;

  const onSubmit = (values: FormValues) =>
    startTransition(async () => {
      const res = await placeOrder({
        ...values,
        items,
        giftWrap,
        couponCode: coupon?.code ?? null,
      });
      if (res.ok && res.orderNumber) {
        setOrder(res.orderNumber);
        clear();
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        toast.error(res.message);
      }
    });

  if (order) {
    return (
      <div className="container-luxe flex flex-col items-center py-28 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-forest text-white">
          <Check className="h-8 w-8" />
        </span>
        <h1 className="mt-6 font-serif text-3xl md:text-4xl">Thank you for your order</h1>
        <p className="mt-3 text-muted">
          Your order <strong className="text-foreground">{order}</strong> is confirmed. A receipt is
          on its way to your inbox.
        </p>
        <Button asChild className="mt-8">
          <Link href="/shop">Continue shopping</Link>
        </Button>
      </div>
    );
  }

  if (hydrated && items.length === 0) {
    return (
      <div className="container-luxe flex flex-col items-center py-28 text-center">
        <h1 className="font-serif text-3xl">Your bag is empty</h1>
        <p className="mt-3 text-muted">Add a piece before checking out.</p>
        <Button asChild className="mt-8">
          <Link href="/shop">Explore the atelier</Link>
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="container-luxe grid gap-12 py-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20 lg:py-16">
      {/* Left: details */}
      <div className="space-y-12">
        <Section step={1} title="Contact">
          <Field error={errors.email?.message}>
            <input {...register("email")} type="email" placeholder="Email address" className={field} />
          </Field>
        </Section>

        <Section step={2} title="Shipping address">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field error={errors.firstName?.message}>
              <input {...register("firstName")} placeholder="First name" className={field} />
            </Field>
            <Field error={errors.lastName?.message}>
              <input {...register("lastName")} placeholder="Last name" className={field} />
            </Field>
          </div>
          <Field error={errors.address?.message}>
            <input {...register("address")} placeholder="Address" className={field} />
          </Field>
          <div className="grid gap-4 sm:grid-cols-3">
            <Field error={errors.city?.message}>
              <input {...register("city")} placeholder="City" className={field} />
            </Field>
            <Field error={errors.postalCode?.message}>
              <input {...register("postalCode")} placeholder="Postal code" className={field} />
            </Field>
            <Field error={errors.country?.message}>
              <input {...register("country")} placeholder="Country" className={field} />
            </Field>
          </div>
          <Field error={errors.phone?.message}>
            <input {...register("phone")} placeholder="Phone (for delivery)" className={field} />
          </Field>
        </Section>

        <Section step={3} title="Delivery method">
          <div className="space-y-3">
            <ShipOption
              {...register("shipping")}
              value="standard"
              icon={<Truck className="h-5 w-5" />}
              title="Insured Standard"
              note="5–9 business days"
              price="Complimentary"
              checked={shippingMethod === "standard"}
            />
            <ShipOption
              {...register("shipping")}
              value="express"
              icon={<Zap className="h-5 w-5" />}
              title="Express"
              note="2–4 business days"
              price={formatPrice(SHIPPING.express)}
              checked={shippingMethod === "express"}
            />
          </div>
        </Section>

        <Section step={4} title="Payment">
          <div className="border border-border bg-surface-muted/40 p-5">
            <p className="flex items-center gap-2 text-sm text-muted">
              <Lock className="h-4 w-4 text-gold" /> This is a demo checkout — no payment is taken.
            </p>
            <div className="mt-4 grid gap-4">
              <input placeholder="Card number" className={field} inputMode="numeric" />
              <div className="grid grid-cols-2 gap-4">
                <input placeholder="MM / YY" className={field} />
                <input placeholder="CVC" className={field} inputMode="numeric" />
              </div>
            </div>
          </div>
        </Section>
      </div>

      {/* Right: summary */}
      <aside className="lg:sticky lg:top-32 lg:self-start">
        <div className="border border-border bg-surface p-6">
          <h2 className="font-serif text-xl">Order summary</h2>
          <ul className="mt-5 max-h-72 divide-y divide-border overflow-y-auto">
            {hydrated &&
              items.map((i) => (
                <li key={i.productId + i.variantId} className="flex gap-4 py-4">
                  <div className="relative aspect-[3/4] w-14 shrink-0 overflow-hidden bg-surface-muted">
                    <Image src={i.image} alt={i.name} fill sizes="56px" className="object-cover" />
                    <span className="absolute right-0 top-0 grid h-5 w-5 place-items-center bg-foreground text-[0.6rem] text-background">
                      {i.quantity}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col">
                    <p className="font-display text-base leading-tight">{i.name}</p>
                    <p className="text-xs text-muted">{i.variantLabel}</p>
                    <span className="mt-auto text-sm tabular-nums">{formatPrice(i.price * i.quantity)}</span>
                  </div>
                </li>
              ))}
          </ul>

          <dl className="mt-5 space-y-2 border-t border-border pt-5 text-sm">
            <SumRow label="Subtotal" value={formatPrice(subtotal)} />
            {discount > 0 && <SumRow label={`Discount (${coupon?.code})`} value={`– ${formatPrice(discount)}`} />}
            {wrap > 0 && <SumRow label="Gift wrap" value={formatPrice(wrap)} />}
            <SumRow label="Shipping" value={ship === 0 ? "Complimentary" : formatPrice(ship)} />
            <div className="flex justify-between border-t border-border pt-3 font-serif text-lg">
              <dt>Total</dt>
              <dd className="tabular-nums">{formatPrice(total)}</dd>
            </div>
          </dl>

          <Button type="submit" size="lg" className="mt-6 w-full" disabled={pending}>
            {pending ? "Placing order…" : `Pay ${formatPrice(total)}`}
          </Button>
          <p className="mt-3 flex items-center justify-center gap-2 text-xs text-muted">
            <Lock className="h-3 w-3" /> Secure, encrypted checkout
          </p>
        </div>
      </aside>
    </form>
  );
}

function Section({ step, title, children }: { step: number; title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="flex items-center gap-3 font-serif text-2xl">
        <span className="grid h-7 w-7 place-items-center rounded-full border border-gold text-xs text-gold">
          {step}
        </span>
        {title}
      </h2>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

function Field({ error, children }: { error?: string; children: React.ReactNode }) {
  return (
    <div>
      {children}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

function SumRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <dt className="text-muted">{label}</dt>
      <dd className="tabular-nums">{value}</dd>
    </div>
  );
}

const ShipOption = ({
  icon,
  title,
  note,
  price,
  checked,
  value,
  ...rest
}: {
  icon: React.ReactNode;
  title: string;
  note: string;
  price: string;
  checked: boolean;
  value: string;
} & React.InputHTMLAttributes<HTMLInputElement>) => (
  <label
    className={cn(
      "flex cursor-pointer items-center gap-4 border p-4 transition-colors",
      checked ? "border-gold bg-surface-muted/40" : "border-border hover:border-foreground/40",
    )}
  >
    <input type="radio" value={value} className="accent-gold" {...rest} />
    <span className="text-gold">{icon}</span>
    <span className="flex-1">
      <span className="block text-sm font-medium">{title}</span>
      <span className="block text-xs text-muted">{note}</span>
    </span>
    <span className="text-sm tabular-nums">{price}</span>
  </label>
);
