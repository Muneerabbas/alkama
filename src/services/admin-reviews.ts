import "server-only";
import { connectDB } from "@/lib/db";
import { Review, type ReviewDoc } from "@/models/Review";
import type { AdminReview } from "@/types/admin";

function toRow(doc: ReviewDoc & { _id: unknown; createdAt?: Date }): AdminReview {
  return {
    id: String(doc._id),
    productSlug: doc.productSlug ?? "",
    author: doc.author,
    location: doc.location ?? "",
    rating: doc.rating,
    title: doc.title ?? "",
    body: doc.body,
    approved: !!doc.approved,
    verified: !!doc.verified,
    createdAt: doc.createdAt?.toISOString() ?? "",
  };
}

export async function listAdminReviews(filter?: "pending" | "approved"): Promise<AdminReview[]> {
  await connectDB();
  const query =
    filter === "pending" ? { approved: false } : filter === "approved" ? { approved: true } : {};
  const docs = await Review.find(query).sort({ createdAt: -1 }).lean<ReviewDoc[]>();
  return docs.map((d) => toRow(d as ReviewDoc & { _id: unknown }));
}
