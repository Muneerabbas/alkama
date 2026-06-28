import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const customerSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true, index: true },
    phone: { type: String, default: "" },
    // Denormalised lifetime metrics, updated when orders are placed.
    ordersCount: { type: Number, default: 0 },
    totalSpent: { type: Number, default: 0 },
    lastOrderAt: { type: Date },
    notes: { type: String, default: "" },
  },
  { timestamps: true },
);

export type CustomerDoc = InferSchemaType<typeof customerSchema> & { _id: string };

export const Customer: Model<CustomerDoc> =
  (models.Customer as Model<CustomerDoc>) ||
  model<CustomerDoc>("Customer", customerSchema);
