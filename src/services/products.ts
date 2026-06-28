import "server-only";
import { connectDB } from "@/lib/db";
import { Product, type ProductDoc } from "@/models/Product";
import type { Product as StoreProduct, Craft } from "@/types";

/** Map a raw DB product into the storefront `Product` shape the UI expects. */
function toStorefront(doc: ProductDoc & { _id: unknown }): StoreProduct {
  const stock = doc.stock ?? 0;
  return {
    id: doc.slug, // storefront keys products by slug (parity with legacy data)
    slug: doc.slug,
    name: doc.name,
    category: doc.category as StoreProduct["category"],
    craft: (doc.craft || "Handloom") as Craft,
    material: doc.material ?? "",
    colors: doc.colors ?? [],
    price: doc.price,
    compareAtPrice: doc.compareAtPrice ?? undefined,
    currency: "INR",
    available: doc.status === "published" && stock > 0,
    bestSeller: doc.bestSeller ?? false,
    newArrival: doc.newArrival ?? false,
    rating: doc.rating ?? 5,
    reviewCount: doc.reviewCount ?? 0,
    images:
      doc.images && doc.images.length
        ? doc.images.map((i) => ({ src: i.src, alt: i.alt ?? "" }))
        : [{ src: doc.featuredImage || doc.thumbnail || "", alt: doc.name }],
    variants: (doc.variants ?? []).map((v) => ({
      id: v.id,
      label: v.label,
      swatch: v.swatch || undefined,
      available: v.available,
    })),
    shortDescription: doc.shortDescription ?? "",
    story: doc.description ?? "",
    technique: doc.technique ?? "",
    dimensions: doc.dimensions ?? "",
    care: doc.care ?? [],
    region: doc.region ?? "Kashmir Valley, India",
    artisanId: doc.artisanId ?? "",
    craftingTime: doc.craftingTime ?? "",
    certificates: doc.certificates ?? [],
  };
}

const PUBLISHED = { status: "published" } as const;

export async function getAllProducts(): Promise<StoreProduct[]> {
  await connectDB();
  const docs = await Product.find(PUBLISHED).sort({ createdAt: -1 }).lean<ProductDoc[]>();
  return docs.map(toStorefront);
}

export async function getProduct(slug: string): Promise<StoreProduct | null> {
  await connectDB();
  const doc = await Product.findOne({ slug, ...PUBLISHED }).lean<ProductDoc>();
  return doc ? toStorefront(doc) : null;
}

export async function getProductsByCategory(category: string): Promise<StoreProduct[]> {
  await connectDB();
  const docs = await Product.find({ category, ...PUBLISHED }).lean<ProductDoc[]>();
  return docs.map(toStorefront);
}

export async function getBestSellers(limit = 8): Promise<StoreProduct[]> {
  await connectDB();
  const docs = await Product.find({ bestSeller: true, ...PUBLISHED })
    .limit(limit)
    .lean<ProductDoc[]>();
  return docs.map(toStorefront);
}

export async function getNewArrivals(limit = 8): Promise<StoreProduct[]> {
  await connectDB();
  const docs = await Product.find({ newArrival: true, ...PUBLISHED })
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean<ProductDoc[]>();
  return docs.map(toStorefront);
}

export async function getRelatedProducts(slug: string, limit = 4): Promise<StoreProduct[]> {
  await connectDB();
  const current = await Product.findOne({ slug }).lean<ProductDoc>();
  if (!current) {
    const any = await Product.find(PUBLISHED).limit(limit).lean<ProductDoc[]>();
    return any.map(toStorefront);
  }
  const sameCat = await Product.find({
    slug: { $ne: slug },
    category: current.category,
    ...PUBLISHED,
  })
    .limit(limit)
    .lean<ProductDoc[]>();

  let pool = sameCat;
  if (pool.length < limit) {
    const fill = await Product.find({
      slug: { $ne: slug },
      category: { $ne: current.category },
      ...PUBLISHED,
    })
      .limit(limit - pool.length)
      .lean<ProductDoc[]>();
    pool = [...pool, ...fill];
  }
  return pool.map(toStorefront);
}
