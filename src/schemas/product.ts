import { z } from "zod";

const imageSchema = z.object({
  src: z.string().url("Image must be a valid URL."),
  alt: z.string().optional().default(""),
});

const variantSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  swatch: z.string().optional().default(""),
  available: z.boolean().default(true),
});

export const productSchema = z.object({
  name: z.string().min(2, "Name is required."),
  slug: z
    .string()
    .min(2)
    .regex(/^[a-z0-9-]+$/, "Slug may contain only lowercase letters, numbers and dashes."),
  sku: z.string().optional().default(""),
  category: z.string().min(1, "Choose a category."),
  subcategory: z.string().optional().default(""),
  craft: z.string().optional().default(""),
  tags: z.array(z.string()).optional().default([]),

  shortDescription: z.string().optional().default(""),
  description: z.string().optional().default(""),
  technique: z.string().optional().default(""),

  price: z.coerce.number().min(0, "Price must be 0 or more."),
  compareAtPrice: z.coerce.number().min(0).nullable().optional(),
  currency: z.string().default("INR"),

  stock: z.coerce.number().int().min(0).default(0),
  lowStockAlert: z.coerce.number().int().min(0).default(3),

  material: z.string().optional().default(""),
  size: z.string().optional().default(""),
  colors: z.array(z.string()).optional().default([]),
  weight: z.string().optional().default(""),
  dimensions: z.string().optional().default(""),
  region: z.string().optional().default("Kashmir Valley, India"),
  craftingTime: z.string().optional().default(""),
  care: z.array(z.string()).optional().default([]),
  shippingInfo: z.string().optional().default(""),
  certificates: z.array(z.string()).optional().default([]),

  thumbnail: z.string().optional().default(""),
  featuredImage: z.string().optional().default(""),
  images: z.array(imageSchema).optional().default([]),
  variants: z.array(variantSchema).optional().default([]),

  artisanId: z.string().optional().default(""),

  status: z.enum(["draft", "published"]).default("published"),
  featured: z.boolean().default(false),
  bestSeller: z.boolean().default(false),
  newArrival: z.boolean().default(false),

  rating: z.coerce.number().min(0).max(5).default(5),
  reviewCount: z.coerce.number().int().min(0).default(0),

  seoTitle: z.string().optional().default(""),
  seoDescription: z.string().optional().default(""),
});

export type ProductInput = z.infer<typeof productSchema>;

// Partial schema for PATCH (any subset of fields).
export const productPatchSchema = productSchema.partial();
