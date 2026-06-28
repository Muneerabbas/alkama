import "server-only";
import { connectDB } from "@/lib/db";
import { Category, type CategoryDoc } from "@/models/Category";
import { Product } from "@/models/Product";
import type { AdminCategory } from "@/types/admin";
import type { CategoryInput } from "@/schemas/category";

function toRow(doc: CategoryDoc & { _id: unknown }, productCount?: number): AdminCategory {
  return {
    id: String(doc._id),
    name: doc.name,
    slug: doc.slug,
    group: doc.group ?? "",
    tagline: doc.tagline ?? "",
    description: doc.description ?? "",
    image: doc.image ?? "",
    isActive: doc.isActive ?? true,
    order: doc.order ?? 0,
    productCount,
  };
}

export async function listAdminCategories(): Promise<AdminCategory[]> {
  await connectDB();
  const docs = await Category.find().sort({ order: 1, name: 1 }).lean<CategoryDoc[]>();

  // Count products per category slug in a single aggregation.
  const counts = await Product.aggregate<{ _id: string; n: number }>([
    { $group: { _id: "$category", n: { $sum: 1 } } },
  ]);
  const countBySlug = new Map(counts.map((c) => [c._id, c.n]));

  return docs.map((d) =>
    toRow(d as CategoryDoc & { _id: unknown }, countBySlug.get(d.slug) ?? 0),
  );
}

export async function getCategoryById(id: string): Promise<Record<string, unknown> | null> {
  await connectDB();
  const doc = await Category.findById(id).lean();
  return doc ? JSON.parse(JSON.stringify(doc)) : null;
}

export async function createCategory(input: CategoryInput): Promise<AdminCategory> {
  await connectDB();
  const created = await Category.create(input);
  return toRow(created.toObject() as CategoryDoc & { _id: unknown });
}

export async function updateCategory(
  id: string,
  input: Partial<CategoryInput>,
): Promise<AdminCategory | null> {
  await connectDB();
  const updated = await Category.findByIdAndUpdate(id, input, {
    new: true,
    runValidators: true,
  }).lean<CategoryDoc>();
  return updated ? toRow(updated as CategoryDoc & { _id: unknown }) : null;
}

export async function deleteCategory(id: string): Promise<boolean> {
  await connectDB();
  const res = await Category.findByIdAndDelete(id);
  return !!res;
}
