import { z } from "zod";

export const categorySchema = z.object({
  name: z.string().min(2, "Name is required."),
  slug: z
    .string()
    .min(2)
    .regex(/^[a-z0-9-]+$/, "Slug may contain only lowercase letters, numbers and dashes."),
  group: z.string().default("Apparel & Textiles"),
  tagline: z.string().optional().default(""),
  description: z.string().optional().default(""),
  image: z.string().optional().default(""),
  seoTitle: z.string().optional().default(""),
  seoDescription: z.string().optional().default(""),
  order: z.coerce.number().int().default(0),
  isActive: z.boolean().default(true),
});

export type CategoryInput = z.infer<typeof categorySchema>;
export const categoryPatchSchema = categorySchema.partial();
