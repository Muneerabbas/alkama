import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const imageSchema = new Schema(
  { src: { type: String, required: true }, alt: { type: String, default: "" } },
  { _id: false },
);

const variantSchema = new Schema(
  {
    id: { type: String, required: true },
    label: { type: String, required: true },
    swatch: { type: String, default: "" },
    available: { type: Boolean, default: true },
  },
  { _id: false },
);

const productSchema = new Schema(
  {
    // Identity
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, index: true },
    sku: { type: String, default: "", index: true },

    // Classification
    category: { type: String, required: true, index: true }, // category slug
    subcategory: { type: String, default: "" },
    craft: { type: String, default: "" },
    tags: { type: [String], default: [] },

    // Copy
    shortDescription: { type: String, default: "" },
    description: { type: String, default: "" }, // long story
    technique: { type: String, default: "" },

    // Pricing
    price: { type: Number, required: true, min: 0 },
    compareAtPrice: { type: Number, default: null },
    currency: { type: String, default: "INR" },

    // Inventory
    stock: { type: Number, default: 0 },
    lowStockAlert: { type: Number, default: 3 },

    // Attributes
    material: { type: String, default: "" },
    size: { type: String, default: "" },
    colors: { type: [String], default: [] },
    weight: { type: String, default: "" },
    dimensions: { type: String, default: "" },
    region: { type: String, default: "Kashmir Valley, India" },
    craftingTime: { type: String, default: "" },
    care: { type: [String], default: [] },
    shippingInfo: { type: String, default: "" },
    certificates: { type: [String], default: [] },

    // Media
    thumbnail: { type: String, default: "" },
    featuredImage: { type: String, default: "" },
    images: { type: [imageSchema], default: [] },
    variants: { type: [variantSchema], default: [] },

    // Relations
    artisanId: { type: String, default: "" },

    // Merchandising flags
    status: { type: String, enum: ["draft", "published"], default: "published", index: true },
    featured: { type: Boolean, default: false },
    bestSeller: { type: Boolean, default: false },
    newArrival: { type: Boolean, default: false },

    // Ratings (denormalised for fast reads)
    rating: { type: Number, default: 5 },
    reviewCount: { type: Number, default: 0 },

    // SEO
    seoTitle: { type: String, default: "" },
    seoDescription: { type: String, default: "" },
  },
  { timestamps: true },
);

// Text index powering admin + storefront search
productSchema.index({ name: "text", description: "text", tags: "text", material: "text" });

productSchema.virtual("available").get(function () {
  return this.status === "published" && (this.stock ?? 0) > 0;
});

export type ProductDoc = InferSchemaType<typeof productSchema> & { _id: string };

export const Product: Model<ProductDoc> =
  (models.Product as Model<ProductDoc>) || model<ProductDoc>("Product", productSchema);
