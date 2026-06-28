import "server-only";
import { connectDB } from "@/lib/db";
import { Category, type CategoryDoc } from "@/models/Category";
import type { Category as StoreCategory } from "@/types";

function toStorefront(doc: CategoryDoc): StoreCategory {
  return {
    slug: doc.slug as StoreCategory["slug"],
    name: doc.name,
    tagline: doc.tagline ?? "",
    description: doc.description ?? "",
    image: doc.image ?? "",
    group: (doc.group ?? "Apparel & Textiles") as StoreCategory["group"],
  };
}

export async function getCategories(): Promise<StoreCategory[]> {
  await connectDB();
  const docs = await Category.find({ isActive: true })
    .sort({ order: 1, name: 1 })
    .lean<CategoryDoc[]>();
  return docs.map(toStorefront);
}

export async function getCategory(slug: string): Promise<StoreCategory | null> {
  await connectDB();
  const doc = await Category.findOne({ slug }).lean<CategoryDoc>();
  return doc ? toStorefront(doc) : null;
}
