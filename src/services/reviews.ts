import "server-only";
import { connectDB } from "@/lib/db";
import { Review, type ReviewDoc } from "@/models/Review";
import type { Review as StoreReview } from "@/types";

function toStore(doc: ReviewDoc & { _id: unknown }): StoreReview {
  return {
    id: String(doc._id),
    author: doc.author,
    location: doc.location ?? "",
    rating: doc.rating,
    title: doc.title ?? "",
    body: doc.body,
    date: (doc as unknown as { createdAt: Date }).createdAt?.toISOString?.() ?? new Date().toISOString(),
  };
}

export async function getApprovedReviews(limit = 8): Promise<StoreReview[]> {
  await connectDB();
  const docs = await Review.find({ approved: true })
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean<ReviewDoc[]>();
  return docs.map((d) => toStore(d as ReviewDoc & { _id: unknown }));
}

export async function getProductReviews(slug: string, limit = 6): Promise<StoreReview[]> {
  await connectDB();
  const docs = await Review.find({ productSlug: slug, approved: true })
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean<ReviewDoc[]>();
  return docs.map((d) => toStore(d as ReviewDoc & { _id: unknown }));
}
