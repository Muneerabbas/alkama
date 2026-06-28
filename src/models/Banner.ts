import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const bannerSchema = new Schema(
  {
    title: { type: String, required: true },
    subtitle: { type: String, default: "" },
    eyebrow: { type: String, default: "" },
    buttonText: { type: String, default: "" },
    buttonLink: { type: String, default: "" },
    image: { type: String, default: "" },
    placement: {
      type: String,
      enum: ["hero", "editorial", "promo"],
      default: "hero",
      index: true,
    },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

export type BannerDoc = InferSchemaType<typeof bannerSchema> & { _id: string };

export const Banner: Model<BannerDoc> =
  (models.Banner as Model<BannerDoc>) || model<BannerDoc>("Banner", bannerSchema);
