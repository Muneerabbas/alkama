"use server";

import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/db";
import { Coupon } from "@/models/Coupon";
import { requireAdmin } from "@/lib/auth/session";
import { couponSchema, couponPatchSchema } from "@/schemas/coupon";
import { createCoupon, updateCoupon, deleteCoupon } from "@/services/admin-coupons";
import type { ActionResult } from "./admin-products";

// ---------------------------------------------------------------------------
// Public: validate a coupon for the cart / checkout (no auth required).
// ---------------------------------------------------------------------------
export interface CouponValidation {
  ok: boolean;
  message: string;
  code?: string;
  type?: "percentage" | "fixed";
  value?: number;
  discount?: number;
}

export async function validateCouponAction(
  rawCode: string,
  subtotal: number,
): Promise<CouponValidation> {
  const code = rawCode.trim().toUpperCase();
  if (!code) return { ok: false, message: "Enter a code." };

  await connectDB();
  const coupon = await Coupon.findOne({ code, isActive: true });
  if (!coupon) return { ok: false, message: "Invalid or expired code." };

  if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date()) {
    return { ok: false, message: "This code has expired." };
  }
  if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
    return { ok: false, message: "This code has reached its usage limit." };
  }
  if (coupon.minPurchase && subtotal < coupon.minPurchase) {
    return {
      ok: false,
      message: `Spend ₹${coupon.minPurchase.toLocaleString("en-IN")} to use this code.`,
    };
  }

  const discount =
    coupon.type === "percentage"
      ? Math.round((subtotal * coupon.value) / 100)
      : Math.min(coupon.value, subtotal);

  return {
    ok: true,
    message: "Code applied.",
    code: coupon.code,
    type: coupon.type as "percentage" | "fixed",
    value: coupon.value,
    discount,
  };
}

// ---------------------------------------------------------------------------
// Admin CRUD
// ---------------------------------------------------------------------------
function revalidateAdmin() {
  revalidatePath("/admin/coupons");
}

export async function createCouponAction(values: unknown): Promise<ActionResult> {
  try {
    await requireAdmin();
    const parsed = couponSchema.safeParse(values);
    if (!parsed.success) return { ok: false, error: parsed.error.issues[0].message };
    const created = await createCoupon(parsed.data);
    revalidateAdmin();
    return { ok: true, id: created.id };
  } catch {
    return { ok: false, error: "Could not create coupon (is the code unique?)." };
  }
}

export async function updateCouponAction(id: string, values: unknown): Promise<ActionResult> {
  try {
    await requireAdmin();
    const parsed = couponPatchSchema.safeParse(values);
    if (!parsed.success) return { ok: false, error: parsed.error.issues[0].message };
    const updated = await updateCoupon(id, parsed.data);
    if (!updated) return { ok: false, error: "Coupon not found." };
    revalidateAdmin();
    return { ok: true, id: updated.id };
  } catch {
    return { ok: false, error: "Could not update coupon." };
  }
}

export async function deleteCouponAction(id: string): Promise<ActionResult> {
  try {
    await requireAdmin();
    await deleteCoupon(id);
    revalidateAdmin();
    return { ok: true };
  } catch {
    return { ok: false, error: "Could not delete coupon." };
  }
}
