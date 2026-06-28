"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Pencil, Trash2, X, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { AnimatePresence, motion } from "motion/react";
import { ConfirmDialog } from "./confirm-dialog";
import { couponSchema, type CouponInput } from "@/schemas/coupon";
import {
  createCouponAction,
  updateCouponAction,
  deleteCouponAction,
} from "@/actions/coupons";
import { formatPrice } from "@/lib/utils";
import type { AdminCoupon } from "@/types/admin";

const input = "w-full border border-border bg-surface px-3.5 py-2.5 text-sm outline-none focus:border-gold";
const label = "block text-xs uppercase tracking-[0.16em] text-muted mb-1.5";

export function CouponsManager({ coupons }: { coupons: AdminCoupon[] }) {
  const router = useRouter();
  const [editing, setEditing] = useState<AdminCoupon | null | "new">(null);
  const [target, setTarget] = useState<AdminCoupon | null>(null);
  const [pending, startTransition] = useTransition();

  const onDelete = () => {
    if (!target) return;
    startTransition(async () => {
      const res = await deleteCouponAction(target.id);
      if (res.ok) toast.success("Coupon deleted.");
      else toast.error(res.error ?? "Failed.");
      setTarget(null);
      router.refresh();
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl">Coupons</h1>
          <p className="mt-1 text-sm text-muted">{coupons.length} total</p>
        </div>
        <button
          onClick={() => setEditing("new")}
          className="flex items-center gap-2 bg-foreground px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-background hover:bg-walnut"
        >
          <Plus className="h-4 w-4" /> New coupon
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg border border-border bg-surface">
        {coupons.length === 0 ? (
          <div className="grid place-items-center py-20 text-center">
            <p className="font-serif text-xl">No coupons yet</p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b border-border bg-surface-muted/50 text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-4 py-3 text-left">Code</th>
                <th className="px-4 py-3 text-left">Discount</th>
                <th className="px-4 py-3 text-left">Min spend</th>
                <th className="px-4 py-3 text-left">Usage</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {coupons.map((c) => (
                <tr key={c.id} className="hover:bg-surface-muted/40">
                  <td className="px-4 py-3">
                    <p className="font-mono font-medium">{c.code}</p>
                    {c.description && <p className="text-xs text-muted">{c.description}</p>}
                  </td>
                  <td className="px-4 py-3">
                    {c.type === "percentage" ? `${c.value}%` : formatPrice(c.value)}
                  </td>
                  <td className="px-4 py-3 tabular-nums">
                    {c.minPurchase ? formatPrice(c.minPurchase) : "—"}
                  </td>
                  <td className="px-4 py-3 tabular-nums">
                    {c.usedCount}
                    {c.usageLimit ? ` / ${c.usageLimit}` : ""}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[0.65rem] uppercase tracking-wide ${
                        c.isActive ? "bg-forest/10 text-forest" : "bg-surface-muted text-muted"
                      }`}
                    >
                      {c.isActive ? "Active" : "Off"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <button
                        onClick={() => setEditing(c)}
                        className="grid h-8 w-8 place-items-center rounded text-muted hover:bg-surface-muted hover:text-foreground"
                        aria-label="Edit"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => setTarget(c)}
                        className="grid h-8 w-8 place-items-center rounded text-muted hover:bg-red-50 hover:text-red-600"
                        aria-label="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <AnimatePresence>
        {editing && (
          <CouponModal
            coupon={editing === "new" ? null : editing}
            onClose={() => setEditing(null)}
            onSaved={() => {
              setEditing(null);
              router.refresh();
            }}
          />
        )}
      </AnimatePresence>

      <ConfirmDialog
        open={!!target}
        title="Delete coupon?"
        description={`“${target?.code}” will be removed.`}
        pending={pending}
        onConfirm={onDelete}
        onCancel={() => setTarget(null)}
      />
    </div>
  );
}

function CouponModal({
  coupon,
  onClose,
  onSaved,
}: {
  coupon: AdminCoupon | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [pending, startTransition] = useTransition();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CouponInput>({
    resolver: zodResolver(couponSchema) as Resolver<CouponInput>,
    defaultValues: {
      code: coupon?.code ?? "",
      type: coupon?.type ?? "percentage",
      value: coupon?.value ?? 10,
      minPurchase: coupon?.minPurchase ?? 0,
      usageLimit: coupon?.usageLimit ?? 0,
      expiresAt: coupon?.expiresAt ? coupon.expiresAt.slice(0, 10) : "",
      isActive: coupon?.isActive ?? true,
      description: coupon?.description ?? "",
    },
  });

  const onSubmit = (values: CouponInput) =>
    startTransition(async () => {
      const payload = { ...values, expiresAt: values.expiresAt || null };
      const res = coupon
        ? await updateCouponAction(coupon.id, payload)
        : await createCouponAction(payload);
      if (res.ok) {
        toast.success(coupon ? "Coupon updated." : "Coupon created.");
        onSaved();
      } else {
        toast.error(res.error ?? "Could not save.");
      }
    });

  return (
    <div className="fixed inset-0 z-[90] grid place-items-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-black/40" />
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97 }}
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-lg border border-border bg-surface p-6"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl">{coupon ? "Edit coupon" : "New coupon"}</h2>
          <button onClick={onClose} aria-label="Close">
            <X className="h-5 w-5 text-muted hover:text-foreground" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <label className="block">
              <span className={label}>Code</span>
              <input className={`${input} font-mono uppercase`} {...register("code")} />
              {errors.code && <span className="mt-1 block text-xs text-red-500">{errors.code.message}</span>}
            </label>
            <label className="block">
              <span className={label}>Type</span>
              <select className={input} {...register("type")}>
                <option value="percentage">Percentage (%)</option>
                <option value="fixed">Fixed (₹)</option>
              </select>
            </label>
            <label className="block">
              <span className={label}>Value</span>
              <input type="number" className={input} {...register("value")} />
            </label>
            <label className="block">
              <span className={label}>Min purchase (₹)</span>
              <input type="number" className={input} {...register("minPurchase")} />
            </label>
            <label className="block">
              <span className={label}>Usage limit (0 = ∞)</span>
              <input type="number" className={input} {...register("usageLimit")} />
            </label>
            <label className="block">
              <span className={label}>Expires</span>
              <input type="date" className={input} {...register("expiresAt")} />
            </label>
          </div>
          <label className="block">
            <span className={label}>Description</span>
            <input className={input} {...register("description")} />
          </label>
          <label className="flex items-center justify-between text-sm">
            <span>Active</span>
            <input type="checkbox" className="h-4 w-4 accent-gold" {...register("isActive")} />
          </label>

          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2 text-xs uppercase tracking-widest text-muted hover:text-foreground">
              Cancel
            </button>
            <button
              type="submit"
              disabled={pending}
              className="flex items-center gap-2 bg-foreground px-5 py-2 text-xs uppercase tracking-widest text-background hover:bg-walnut disabled:opacity-60"
            >
              {pending && <Loader2 className="h-4 w-4 animate-spin" />}
              {coupon ? "Save" : "Create"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
