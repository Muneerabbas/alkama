import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

/**
 * Singleton document (key: "default") holding all editable homepage content.
 * Section product lists store product slugs so they survive re-seeds.
 */
const testimonialSchema = new Schema(
  {
    author: String,
    location: String,
    rating: { type: Number, default: 5 },
    title: String,
    body: String,
  },
  { _id: false },
);

const homepageSchema = new Schema(
  {
    key: { type: String, default: "default", unique: true, index: true },

    hero: {
      eyebrow: { type: String, default: "" },
      title: { type: String, default: "" },
      subtitle: { type: String, default: "" },
      primaryCtaText: { type: String, default: "Shop the Collection" },
      primaryCtaLink: { type: String, default: "/shop" },
      secondaryCtaText: { type: String, default: "Discover Kashmir" },
      secondaryCtaLink: { type: String, default: "/about" },
      image: { type: String, default: "" },
    },

    announcements: { type: [String], default: [] },
    featuredCollectionSlugs: { type: [String], default: [] },
    trendingProductSlugs: { type: [String], default: [] },
    latestProductSlugs: { type: [String], default: [] },
    testimonials: { type: [testimonialSchema], default: [] },
  },
  { timestamps: true },
);

export type HomepageDoc = InferSchemaType<typeof homepageSchema> & { _id: string };

export const Homepage: Model<HomepageDoc> =
  (models.Homepage as Model<HomepageDoc>) ||
  model<HomepageDoc>("Homepage", homepageSchema);
