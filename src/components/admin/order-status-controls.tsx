"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { updateOrderStatusAction } from "@/actions/admin-orders";

const STATUSES = ["pending", "paid", "processing", "packed", "shipped", "delivered", "cancelled", "refunded"];
const PAYMENTS = ["unpaid", "paid", "refunded"];
const select = "w-full border border-border bg-surface px-3 py-2.5 text-sm outline-none focus:border-gold capitalize";

export function OrderStatusControls({
  id,
  status,
  paymentStatus,
}: {
  id: string;
  status: string;
  paymentStatus: string;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const update = (next: { status?: string; paymentStatus?: string }) =>
    startTransition(async () => {
      const res = await updateOrderStatusAction(id, next.status, next.paymentStatus);
      if (res.ok) toast.success("Order updated.");
      else toast.error(res.error ?? "Failed.");
      router.refresh();
    });

  return (
    <div className="space-y-4">
      <label className="block">
        <span className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">
          Fulfilment status
        </span>
        <select
          value={status}
          disabled={pending}
          onChange={(e) => update({ status: e.target.value })}
          className={select}
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">
          Payment status
        </span>
        <select
          value={paymentStatus}
          disabled={pending}
          onChange={(e) => update({ paymentStatus: e.target.value })}
          className={select}
        >
          {PAYMENTS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
