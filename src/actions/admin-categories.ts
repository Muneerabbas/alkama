"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth/session";
import { categorySchema, categoryPatchSchema } from "@/schemas/category";
import {
  createCategory,
  updateCategory,
  deleteCategory,
} from "@/services/admin-categories";
import type { ActionResult } from "./admin-products";

function revalidateStore() {
  revalidatePath("/admin/categories");
  revalidatePath("/shop");
  revalidatePath("/");
}

export async function createCategoryAction(values: unknown): Promise<ActionResult> {
  try {
    await requireAdmin();
    const parsed = categorySchema.safeParse(values);
    if (!parsed.success) return { ok: false, error: parsed.error.issues[0].message };
    const created = await createCategory(parsed.data);
    revalidateStore();
    return { ok: true, id: created.id };
  } catch {
    return { ok: false, error: "Could not create category (is the slug unique?)." };
  }
}

export async function updateCategoryAction(
  id: string,
  values: unknown,
): Promise<ActionResult> {
  try {
    await requireAdmin();
    const parsed = categoryPatchSchema.safeParse(values);
    if (!parsed.success) return { ok: false, error: parsed.error.issues[0].message };
    const updated = await updateCategory(id, parsed.data);
    if (!updated) return { ok: false, error: "Category not found." };
    revalidateStore();
    return { ok: true, id: updated.id };
  } catch {
    return { ok: false, error: "Could not update category." };
  }
}

export async function deleteCategoryAction(id: string): Promise<ActionResult> {
  try {
    await requireAdmin();
    const ok = await deleteCategory(id);
    revalidateStore();
    return { ok };
  } catch {
    return { ok: false, error: "Could not delete category." };
  }
}
