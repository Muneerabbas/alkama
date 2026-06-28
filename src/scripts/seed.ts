/**
 * Seed script — idempotent.
 *   npm run seed
 *
 * Creates: one admin, the full Kashmiri category taxonomy, all demo products
 * (from the original static frontend data), homepage CMS content, coupons and a
 * few approved reviews — so the storefront is never empty.
 */
// Load .env.local BEFORE any module reads process.env (Node 20.12+ / 25).
try {
  process.loadEnvFile(".env.local");
} catch {
  /* env may already be present in the environment */
}

import { connectDB } from "@/lib/db";
import { hashPassword } from "@/lib/auth/password";
import { slugify } from "@/lib/utils";
import { img } from "@/lib/images";

import { Admin } from "@/models/Admin";
import { Category } from "@/models/Category";
import { Product } from "@/models/Product";
import { Coupon } from "@/models/Coupon";
import { Review } from "@/models/Review";
import { Homepage } from "@/models/Homepage";

import { categories as staticCategories } from "@/lib/data/categories";
import { products as staticProducts } from "@/lib/data/products";
import { collections, reviews as staticReviews } from "@/lib/data/collections";
import mongoose from "mongoose";

// The full Kashmiri taxonomy requested by the brief, grouped sensibly.
const KASHMIRI_CATEGORIES: { name: string; group: string }[] = [
  { name: "Pashmina Shawls", group: "Apparel & Textiles" },
  { name: "Cashmere Shawls", group: "Apparel & Textiles" },
  { name: "Sozni Shawls", group: "Apparel & Textiles" },
  { name: "Kani Shawls", group: "Apparel & Textiles" },
  { name: "Jamawar Shawls", group: "Apparel & Textiles" },
  { name: "Silk Shawls", group: "Apparel & Textiles" },
  { name: "Wool Shawls", group: "Apparel & Textiles" },
  { name: "Embroidered Shawls", group: "Apparel & Textiles" },
  { name: "Stoles", group: "Apparel & Textiles" },
  { name: "Scarves", group: "Apparel & Textiles" },
  { name: "Suits", group: "Apparel & Textiles" },
  { name: "Dress Materials", group: "Apparel & Textiles" },
  { name: "Phirans", group: "Apparel & Textiles" },
  { name: "Kurtas", group: "Apparel & Textiles" },
  { name: "Walnut Wood Crafts", group: "Home & Craft" },
  { name: "Paper Mache", group: "Home & Craft" },
  { name: "Copperware", group: "Home & Craft" },
  { name: "Carpets", group: "Home & Craft" },
  { name: "Rugs", group: "Home & Craft" },
  { name: "Willow Baskets", group: "Home & Craft" },
  { name: "Dry Fruits", group: "Gourmet & Gifting" },
  { name: "Saffron", group: "Gourmet & Gifting" },
  { name: "Honey", group: "Gourmet & Gifting" },
  { name: "Spices", group: "Gourmet & Gifting" },
];

async function seedAdmin() {
  const email = (process.env.SEED_ADMIN_EMAIL || "admin@example.com").toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD || "ChangeMe123!";
  const name = process.env.SEED_ADMIN_NAME || "Atelier Admin";

  const existing = await Admin.findOne({ email });
  if (existing) {
    console.log(`  • admin ${email} already exists — skipped`);
    return;
  }
  const passwordHash = await hashPassword(password);
  await Admin.create({ name, email, passwordHash, role: "superadmin" });
  console.log(`  ✓ admin created: ${email}`);
}

async function seedCategories() {
  // Start from the curated storefront categories (nicer copy + imagery, and the
  // slugs the navigation already links to), then merge in the wider taxonomy.
  const bySlug = new Map<string, Record<string, unknown>>();

  for (const c of staticCategories) {
    bySlug.set(c.slug, {
      name: c.name,
      slug: c.slug,
      group: c.group,
      tagline: c.tagline,
      description: c.description,
      image: c.image,
      seoTitle: `${c.name} — ${c.tagline}`,
      seoDescription: c.description,
      isActive: true,
    });
  }

  KASHMIRI_CATEGORIES.forEach((c, i) => {
    const slug = slugify(c.name);
    if (bySlug.has(slug)) return; // keep curated version
    bySlug.set(slug, {
      name: c.name,
      slug,
      group: c.group,
      tagline: `Handcrafted ${c.name.toLowerCase()} of Kashmir`,
      description: `Authentic ${c.name} from the artisans of the Kashmir valley.`,
      image: img(`cat-${slug}`, 1200, 1500),
      seoTitle: `${c.name} | Alkama Kashmir`,
      seoDescription: `Shop authentic Kashmiri ${c.name.toLowerCase()} at Alkama.`,
      order: 100 + i,
      isActive: true,
    });
  });

  const docs = [...bySlug.values()];
  let created = 0;
  for (const doc of docs) {
    await Category.updateOne(
      { slug: doc.slug as string },
      { $setOnInsert: doc },
      { upsert: true },
    );
    created++;
  }
  console.log(`  ✓ categories upserted: ${created}`);
}

async function seedProducts() {
  let count = 0;
  for (const p of staticProducts) {
    const stock = p.available === false ? 0 : 18;
    const doc = {
      name: p.name,
      slug: p.slug,
      sku: `ALK-${p.slug.slice(0, 6).toUpperCase()}-${String(count + 1).padStart(3, "0")}`,
      category: p.category,
      craft: p.craft,
      tags: [p.craft, p.material].filter(Boolean),
      shortDescription: p.shortDescription,
      description: p.story,
      technique: p.technique,
      price: p.price,
      compareAtPrice: p.compareAtPrice ?? null,
      currency: "INR",
      stock,
      lowStockAlert: 3,
      material: p.material,
      colors: p.colors,
      dimensions: p.dimensions,
      region: p.region,
      craftingTime: p.craftingTime,
      care: p.care,
      certificates: p.certificates,
      thumbnail: p.images[0]?.src ?? "",
      featuredImage: p.images[0]?.src ?? "",
      images: p.images,
      variants: p.variants,
      artisanId: p.artisanId,
      status: "published",
      featured: !!p.bestSeller,
      bestSeller: !!p.bestSeller,
      newArrival: !!p.newArrival,
      rating: p.rating,
      reviewCount: p.reviewCount,
      seoTitle: `${p.name} | Alkama`,
      seoDescription: p.shortDescription,
    };
    await Product.updateOne({ slug: p.slug }, { $setOnInsert: doc }, { upsert: true });
    count++;
  }
  console.log(`  ✓ products upserted: ${count}`);
}

async function seedCoupons() {
  const coupons = [
    { code: "KASHMIR10", type: "percentage", value: 10, description: "10% off your order" },
    { code: "ATELIER15", type: "percentage", value: 15, minPurchase: 30000, description: "15% off orders above ₹30,000" },
  ];
  for (const c of coupons) {
    await Coupon.updateOne({ code: c.code }, { $setOnInsert: c }, { upsert: true });
  }
  console.log(`  ✓ coupons upserted: ${coupons.length}`);
}

async function seedReviews() {
  const existing = await Review.countDocuments();
  if (existing > 0) {
    console.log(`  • reviews already present (${existing}) — skipped`);
    return;
  }
  const featured = staticProducts.filter((p) => p.bestSeller).slice(0, 3);
  const docs = staticReviews.map((r, i) => ({
    productSlug: featured[i % featured.length]?.slug ?? staticProducts[0].slug,
    author: r.author,
    location: r.location,
    rating: Math.round(r.rating),
    title: r.title,
    body: r.body,
    approved: true,
    verified: true,
  }));
  await Review.insertMany(docs);
  console.log(`  ✓ reviews created: ${docs.length}`);
}

async function seedHomepage() {
  const hero = {
    eyebrow: "Handwoven in Kashmir since 1934",
    title: "The quiet luxury of a thousand hands",
    subtitle:
      "Pashmina shawls, Sozni embroidery, walnut wood and copper — heirlooms shaped slowly, by master artisans of the valley.",
    primaryCtaText: "Shop the Collection",
    primaryCtaLink: "/shop",
    secondaryCtaText: "Discover Kashmir",
    secondaryCtaLink: "/about",
    image: img("hero", 2000, 2200),
  };
  const data = {
    key: "default",
    hero,
    announcements: [
      "Complimentary worldwide shipping on orders above ₹25,000",
      "Each piece is hand-signed by its artisan",
      "GI-certified Kashmiri Pashmina — woven, never printed",
      "Gift wrapping in handmade walnut boxes",
    ],
    featuredCollectionSlugs: collections.map((c) => c.slug),
    trendingProductSlugs: staticProducts.filter((p) => p.bestSeller).map((p) => p.slug),
    latestProductSlugs: staticProducts.filter((p) => p.newArrival).map((p) => p.slug),
    testimonials: staticReviews.map((r) => ({
      author: r.author,
      location: r.location,
      rating: Math.round(r.rating),
      title: r.title,
      body: r.body,
    })),
  };
  await Homepage.updateOne({ key: "default" }, { $set: data }, { upsert: true });
  console.log("  ✓ homepage content upserted");
}

async function main() {
  console.log("⟡ Seeding Alkama database…");
  await connectDB();
  await seedAdmin();
  await seedCategories();
  await seedProducts();
  await seedCoupons();
  await seedReviews();
  await seedHomepage();
  console.log("✓ Seed complete.");
  await mongoose.connection.close();
  process.exit(0);
}

main().catch(async (err) => {
  console.error("✗ Seed failed:", err);
  await mongoose.connection.close().catch(() => {});
  process.exit(1);
});
