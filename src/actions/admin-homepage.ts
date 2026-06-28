"use server";

import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/db";
import { Homepage } from "@/models/Homepage";
import { requireAdmin } from "@/lib/auth/session";
import { homepageSchema } from "@/schemas/homepage";
import type { ActionResult } from "./admin-products";

export async function updateHomepageAction(values: unknown): Promise<ActionResult> {
  try {
    await requireAdmin();
    const parsed = homepageSchema.safeParse(values);
    if (!parsed.success) return { ok: false, error: parsed.error.issues[0].message };

    const announcements = parsed.data.announcements
      .map((a) => a.trim())
      .filter(Boolean);

    await connectDB();
    await Homepage.updateOne(
      { key: "default" },
      { $set: { hero: parsed.data.hero, announcements } },
      { upsert: true },
    );

    // Hero shows on home; announcements show site-wide.
    revalidatePath("/", "layout");
    return { ok: true };
  } catch {
    return { ok: false, error: "Could not save homepage content." };
  }
}
