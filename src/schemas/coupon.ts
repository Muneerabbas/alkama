import { z } from "zod";

export const couponSchema = z.object({
  code: z
    .string()
    .min(2)
    .regex(/^[A-Za-z0-9_-]+$/, "Use letters, numbers, dashes or underscores only.")
    .transform((s) => s.toUpperCase()),
  type: z.enum(["percentage", "fixed"]),
  value: z.coerce.number().min(0),
  minPurchase: z.coerce.number().min(0).default(0),
  usageLimit: z.coerce.number().int().min(0).default(0),
  expiresAt: z.string().nullable().optional(),
  isActive: z.boolean().default(true),
  description: z.string().default(""),
});

export type CouponInput = z.infer<typeof couponSchema>;
export const couponPatchSchema = couponSchema.partial();
