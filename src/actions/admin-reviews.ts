"use server";

import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/db";
import { Review } from "@/models/Review";
import { Product } from "@/models/Product";
import { requireAdmin } from "@/lib/auth/session";
import type { ActionResult } from "./admin-products";

/** Recompute a product's denormalised rating + count from approved reviews. */
async function syncProductRating(productSlug?: string) {
  if (!productSlug) return;
  const agg = await Review.aggregate<{ avg: number; n: number }>([
    { $match: { productSlug, approved: true } },
    { $group: { _id: null, avg: { $avg: "$rating" }, n: { $sum: 1 } } },
  ]);
  const avg = agg[0]?.avg ?? 5;
  const n = agg[0]?.n ?? 0;
  await Product.updateOne(
    { slug: productSlug },
    { $set: { rating: Math.round(avg * 10) / 10, reviewCount: n } },
  );
  revalidatePath(`/product/${productSlug}`);
}

export async function setReviewApprovalAction(
  id: string,
  approved: boolean,
): Promise<ActionResult> {
  try {
    await requireAdmin();
    await connectDB();
    const review = await Review.findByIdAndUpdate(id, { approved }, { new: true });
    if (!review) return { ok: false, error: "Review not found." };
    await syncProductRating(review.productSlug ?? undefined);
    revalidatePath("/admin/reviews");
    revalidatePath("/");
    return { ok: true };
  } catch {
    return { ok: false, error: "Could not update review." };
  }
}

export async function deleteReviewAction(id: string): Promise<ActionResult> {
  try {
    await requireAdmin();
    await connectDB();
    const review = await Review.findByIdAndDelete(id);
    await syncProductRating(review?.productSlug ?? undefined);
    revalidatePath("/admin/reviews");
    return { ok: true };
  } catch {
    return { ok: false, error: "Could not delete review." };
  }
}
