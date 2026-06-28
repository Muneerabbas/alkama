import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getOrderById } from "@/services/admin-orders";
import { OrderStatusControls } from "@/components/admin/order-status-controls";
import { formatPrice } from "@/lib/utils";

export const metadata = { title: "Order" };

interface OrderItem {
  name: string;
  variantLabel: string;
  quantity: number;
  price: number;
  image: string;
}
interface Address {
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  phone: string;
}

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = (await getOrderById(id)) as Record<string, unknown> | null;
  if (!order) notFound();

  const items = (order.items as OrderItem[]) ?? [];
  const addr = order.shippingAddress as Address;
  const created = new Date(order.createdAt as string);

  return (
    <div className="space-y-6">
      <Link href="/admin/orders" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back to orders
      </Link>

      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="font-mono text-2xl">{order.orderNumber as string}</h1>
        <p className="text-sm text-muted">
          {created.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* Items + totals */}
        <div className="space-y-6">
          <div className="rounded-lg border border-border bg-surface">
            <h2 className="border-b border-border px-5 py-3 font-serif text-lg">Items</h2>
            <ul className="divide-y divide-border">
              {items.map((it, i) => (
                <li key={i} className="flex items-center gap-4 px-5 py-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={it.image} alt="" className="h-12 w-12 rounded object-cover bg-surface-muted" />
                  <div className="flex-1">
                    <p className="font-medium">{it.name}</p>
                    <p className="text-xs text-muted">
                      {it.variantLabel} · Qty {it.quantity}
                    </p>
                  </div>
                  <span className="tabular-nums">{formatPrice(it.price * it.quantity)}</span>
                </li>
              ))}
            </ul>
            <dl className="space-y-1.5 border-t border-border px-5 py-4 text-sm">
              <Row label="Subtotal" value={formatPrice(order.subtotal as number)} />
              {(order.discount as number) > 0 && (
                <Row label={`Discount${order.couponCode ? ` (${order.couponCode})` : ""}`} value={`– ${formatPrice(order.discount as number)}`} />
              )}
              {(order.giftWrap as boolean) && <Row label="Gift wrap" value="included" />}
              <Row label="Shipping" value={(order.shipping as number) ? formatPrice(order.shipping as number) : "Complimentary"} />
              <div className="flex justify-between border-t border-border pt-2 font-serif text-base">
                <dt>Total</dt>
                <dd className="tabular-nums">{formatPrice(order.total as number)}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Side: status + customer */}
        <div className="space-y-6">
          <div className="rounded-lg border border-border bg-surface p-5">
            <h2 className="mb-4 font-serif text-lg">Status</h2>
            <OrderStatusControls
              id={id}
              status={order.status as string}
              paymentStatus={order.paymentStatus as string}
            />
          </div>

          <div className="rounded-lg border border-border bg-surface p-5">
            <h2 className="mb-3 font-serif text-lg">Customer</h2>
            <p className="text-sm font-medium">
              {addr.firstName} {addr.lastName}
            </p>
            <p className="text-sm text-muted">{order.email as string}</p>
            <p className="mt-3 text-sm text-muted">
              {addr.address}
              <br />
              {addr.city}, {addr.postalCode}
              <br />
              {addr.country}
              <br />
              {addr.phone}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <dt className="text-muted">{label}</dt>
      <dd className="tabular-nums">{value}</dd>
    </div>
  );
}
