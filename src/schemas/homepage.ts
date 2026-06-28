import { z } from "zod";

export const heroSchema = z.object({
  eyebrow: z.string().max(120).default(""),
  title: z.string().min(2, "Title is required."),
  subtitle: z.string().default(""),
  primaryCtaText: z.string().default("Shop the Collection"),
  primaryCtaLink: z.string().default("/shop"),
  secondaryCtaText: z.string().default("Discover Kashmir"),
  secondaryCtaLink: z.string().default("/about"),
  image: z.string().default(""),
});

export const homepageSchema = z.object({
  hero: heroSchema,
  // Announcement bar messages — empty strings are filtered out server-side.
  announcements: z.array(z.string()).default([]),
});

export type HomepageInput = z.infer<typeof homepageSchema>;
