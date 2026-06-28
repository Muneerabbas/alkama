import "server-only";
import { connectDB } from "@/lib/db";
import { Product, type ProductDoc } from "@/models/Product";
import type { AdminProduct, Paginated } from "@/types/admin";
import type { ProductInput } from "@/schemas/product";

function toRow(doc: ProductDoc & { _id: unknown; createdAt?: Date; updatedAt?: Date }): AdminProduct {
  return {
    id: String(doc._id),
    name: doc.name,
    slug: doc.slug,
    sku: doc.sku ?? "",
    category: doc.category,
    craft: doc.craft ?? "",
    price: doc.price,
    compareAtPrice: doc.compareAtPrice ?? null,
    stock: doc.stock ?? 0,
    lowStockAlert: doc.lowStockAlert ?? 3,
    status: (doc.status ?? "published") as AdminProduct["status"],
    featured: !!doc.featured,
    bestSeller: !!doc.bestSeller,
    newArrival: !!doc.newArrival,
    thumbnail: doc.thumbnail || doc.images?.[0]?.src || "",
    images: (doc.images ?? []).map((i) => ({ src: i.src, alt: i.alt ?? "" })),
    createdAt: doc.createdAt?.toISOString() ?? "",
    updatedAt: doc.updatedAt?.toISOString() ?? "",
  };
}

export interface ListProductsParams {
  page?: number;
  perPage?: number;
  search?: string;
  status?: "draft" | "published" | "all";
  category?: string;
}

export async function listProducts(
  params: ListProductsParams = {},
): Promise<Paginated<AdminProduct>> {
  await connectDB();
  const page = Math.max(1, params.page ?? 1);
  const perPage = Math.min(100, Math.max(1, params.perPage ?? 10));

  const query: Record<string, unknown> = {};
  if (params.status && params.status !== "all") query.status = params.status;
  if (params.category) query.category = params.category;
  if (params.search) {
    const rx = new RegExp(params.search.trim(), "i");
    query.$or = [{ name: rx }, { sku: rx }, { slug: rx }];
  }

  const [docs, total] = await Promise.all([
    Product.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * perPage)
      .limit(perPage)
      .lean<ProductDoc[]>(),
    Product.countDocuments(query),
  ]);

  return {
    items: docs.map((d) => toRow(d as ProductDoc & { _id: unknown })),
    total,
    page,
    perPage,
    pages: Math.ceil(total / perPage) || 1,
  };
}

/** Full product document for the edit form. */
export async function getProductById(id: string): Promise<Record<string, unknown> | null> {
  await connectDB();
  const doc = await Product.findById(id).lean();
  if (!doc) return null;
  return JSON.parse(JSON.stringify(doc));
}

export async function createProduct(input: ProductInput): Promise<AdminProduct> {
  await connectDB();
  const created = await Product.create(input);
  return toRow(created.toObject() as ProductDoc & { _id: unknown });
}

export async function updateProduct(
  id: string,
  input: Partial<ProductInput>,
): Promise<AdminProduct | null> {
  await connectDB();
  const updated = await Product.findByIdAndUpdate(id, input, {
    new: true,
    runValidators: true,
  }).lean<ProductDoc>();
  return updated ? toRow(updated as ProductDoc & { _id: unknown }) : null;
}

export async function deleteProduct(id: string): Promise<boolean> {
  await connectDB();
  const res = await Product.findByIdAndDelete(id);
  return !!res;
}

export async function slugExists(slug: string, excludeId?: string): Promise<boolean> {
  await connectDB();
  const found = await Product.findOne({
    slug,
    ...(excludeId ? { _id: { $ne: excludeId } } : {}),
  })
    .select("_id")
    .lean();
  return !!found;
}
