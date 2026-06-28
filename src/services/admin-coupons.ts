import "server-only";
import { connectDB } from "@/lib/db";
import { Coupon, type CouponDoc } from "@/models/Coupon";
import type { AdminCoupon } from "@/types/admin";
import type { CouponInput } from "@/schemas/coupon";

function toRow(doc: CouponDoc & { _id: unknown }): AdminCoupon {
  return {
    id: String(doc._id),
    code: doc.code,
    type: doc.type as AdminCoupon["type"],
    value: doc.value,
    minPurchase: doc.minPurchase ?? 0,
    usageLimit: doc.usageLimit ?? 0,
    usedCount: doc.usedCount ?? 0,
    expiresAt: doc.expiresAt ? new Date(doc.expiresAt).toISOString() : null,
    isActive: doc.isActive ?? true,
    description: doc.description ?? "",
  };
}

export async function listAdminCoupons(): Promise<AdminCoupon[]> {
  await connectDB();
  const docs = await Coupon.find().sort({ createdAt: -1 }).lean<CouponDoc[]>();
  return docs.map((d) => toRow(d as CouponDoc & { _id: unknown }));
}

export async function createCoupon(input: CouponInput): Promise<AdminCoupon> {
  await connectDB();
  const created = await Coupon.create({
    ...input,
    expiresAt: input.expiresAt ? new Date(input.expiresAt) : null,
  });
  return toRow(created.toObject() as CouponDoc & { _id: unknown });
}

export async function updateCoupon(
  id: string,
  input: Partial<CouponInput>,
): Promise<AdminCoupon | null> {
  await connectDB();
  const patch: Record<string, unknown> = { ...input };
  if ("expiresAt" in input) patch.expiresAt = input.expiresAt ? new Date(input.expiresAt) : null;
  const updated = await Coupon.findByIdAndUpdate(id, patch, { new: true }).lean<CouponDoc>();
  return updated ? toRow(updated as CouponDoc & { _id: unknown }) : null;
}

export async function deleteCoupon(id: string): Promise<boolean> {
  await connectDB();
  return !!(await Coupon.findByIdAndDelete(id));
}
