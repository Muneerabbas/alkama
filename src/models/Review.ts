import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const reviewSchema = new Schema(
  {
    product: { type: Schema.Types.ObjectId, ref: "Product", index: true },
    productSlug: { type: String, index: true },
    author: { type: String, required: true },
    email: { type: String, default: "" },
    location: { type: String, default: "" },
    rating: { type: Number, required: true, min: 1, max: 5 },
    title: { type: String, default: "" },
    body: { type: String, required: true },
    images: { type: [String], default: [] },
    approved: { type: Boolean, default: false, index: true },
    verified: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export type ReviewDoc = InferSchemaType<typeof reviewSchema> & { _id: string };

export const Review: Model<ReviewDoc> =
  (models.Review as Model<ReviewDoc>) || model<ReviewDoc>("Review", reviewSchema);
