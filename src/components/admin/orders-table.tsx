"use client";

import { useTransition } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { updateOrderStatusAction } from "@/actions/admin-orders";
import { formatPrice, cn } from "@/lib/utils";
import type { AdminOrderRow, Paginated } from "@/types/admin";

const STATUSES = [
  "pending",
  "paid",
  "processing",
  "packed",
  "shipped",
  "delivered",
  "cancelled",
  "refunded",
];

const statusColor: Record<string, string> = {
  pending: "bg-surface-muted text-muted",
  paid: "bg-forest/10 text-forest",
  processing: "bg-blue-50 text-blue-700",
  packed: "bg-blue-50 text-blue-700",
  shipped: "bg-amber-50 text-amber-700",
  delivered: "bg-forest/10 text-forest",
  cancelled: "bg-red-50 text-red-600",
  refunded: "bg-red-50 text-red-600",
};

export function OrdersTable({ data, status }: { data: Paginated<AdminOrderRow>; status: string }) {
  const router = useRouter();
  const params = useSearchParams();
  const [pending, startTransition] = useTransition();

  const setParam = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(patch)) {
      if (!v) next.delete(k);
      else next.set(k, v);
    }
    router.push(`/admin/orders?${next.toString()}`);
  };

  const changeStatus = (id: string, value: string) =>
    startTransition(async () => {
      const res = await updateOrderStatusAction(id, value);
      if (res.ok) toast.success("Order status updated.");
      else toast.error(res.error ?? "Failed.");
      router.refresh();
    });

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-3xl">Orders</h1>
          <p className="mt-1 text-sm text-muted">{data.total} total</p>
        </div>
        <select
          value={status}
          onChange={(e) => setParam({ status: e.target.value === "all" ? null : e.target.value, page: null })}
          className="border border-border bg-surface px-3 py-2.5 text-sm outline-none focus:border-gold"
        >
          <option value="all">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s} className="capitalize">
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto rounded-lg border border-border bg-surface">
        {data.items.length === 0 ? (
          <div className="grid place-items-center gap-2 py-20 text-center">
            <p className="font-serif text-xl">No orders yet</p>
            <p className="text-sm text-muted">Orders placed at checkout will appear here.</p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b border-border bg-surface-muted/50 text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-4 py-3 text-left">Order</th>
                <th className="px-4 py-3 text-left">Customer</th>
                <th className="px-4 py-3 text-left">Items</th>
                <th className="px-4 py-3 text-left">Total</th>
                <th className="px-4 py-3 text-left">Payment</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {data.items.map((o) => (
                <tr key={o.id} className="hover:bg-surface-muted/40">
                  <td className="px-4 py-3">
                    <Link href={`/admin/orders/${o.id}`} className="font-mono text-xs hover:text-gold">
                      {o.orderNumber}
                    </Link>
                    <p className="text-xs text-muted">
                      {new Date(o.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium">{o.customerName}</p>
                    <p className="text-xs text-muted">{o.email}</p>
                  </td>
                  <td className="px-4 py-3 tabular-nums">{o.itemCount}</td>
                  <td className="px-4 py-3 tabular-nums">{formatPrice(o.total)}</td>
                  <td className="px-4 py-3">
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-0.5 text-[0.65rem] uppercase tracking-wide",
                        o.paymentStatus === "paid" ? "bg-forest/10 text-forest" : "bg-surface-muted text-muted",
                      )}
                    >
                      {o.paymentStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={o.status}
                      disabled={pending}
                      onChange={(e) => changeStatus(o.id, e.target.value)}
                      className={cn(
                        "rounded-full border-0 px-2.5 py-1 text-[0.65rem] uppercase tracking-wide outline-none",
                        statusColor[o.status] ?? "bg-surface-muted text-muted",
                      )}
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link href={`/admin/orders/${o.id}`} className="text-xs uppercase tracking-wide text-gold hover:underline">
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {data.pages > 1 && (
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted">
            Page {data.page} of {data.pages}
          </span>
          <div className="flex gap-2">
            <button
              disabled={data.page <= 1}
              onClick={() => setParam({ page: String(data.page - 1) })}
              className="flex items-center gap-1 border border-border px-3 py-2 disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" /> Prev
            </button>
            <button
              disabled={data.page >= data.pages}
              onClick={() => setParam({ page: String(data.page + 1) })}
              className="flex items-center gap-1 border border-border px-3 py-2 disabled:opacity-40"
            >
              Next <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
