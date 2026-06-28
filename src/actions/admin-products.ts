"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth/session";
import { productSchema, productPatchSchema } from "@/schemas/product";
import {
  createProduct,
  updateProduct,
  deleteProduct,
  slugExists,
} from "@/services/admin-products";

export interface ActionResult {
  ok: boolean;
  id?: string;
  error?: string;
}

function revalidateStore(slug?: string) {
  revalidatePath("/admin/products");
  revalidatePath("/");
  revalidatePath("/shop");
  if (slug) revalidatePath(`/product/${slug}`);
}

export async function createProductAction(values: unknown): Promise<ActionResult> {
  try {
    await requireAdmin();
    const parsed = productSchema.safeParse(values);
    if (!parsed.success) return { ok: false, error: parsed.error.issues[0].message };

    if (await slugExists(parsed.data.slug)) {
      return { ok: false, error: "A product with this slug already exists." };
    }

    const created = await createProduct(parsed.data);
    revalidateStore(created.slug);
    return { ok: true, id: created.id };
  } catch (err) {
    return { ok: false, error: errorMessage(err) };
  }
}

export async function updateProductAction(
  id: string,
  values: unknown,
): Promise<ActionResult> {
  try {
    await requireAdmin();
    const parsed = productPatchSchema.safeParse(values);
    if (!parsed.success) return { ok: false, error: parsed.error.issues[0].message };

    if (parsed.data.slug && (await slugExists(parsed.data.slug, id))) {
      return { ok: false, error: "A product with this slug already exists." };
    }

    const updated = await updateProduct(id, parsed.data);
    if (!updated) return { ok: false, error: "Product not found." };
    revalidateStore(updated.slug);
    return { ok: true, id: updated.id };
  } catch (err) {
    return { ok: false, error: errorMessage(err) };
  }
}

export async function deleteProductAction(id: string): Promise<ActionResult> {
  try {
    await requireAdmin();
    const ok = await deleteProduct(id);
    revalidateStore();
    return { ok };
  } catch (err) {
    return { ok: false, error: errorMessage(err) };
  }
}

function errorMessage(err: unknown): string {
  if (err instanceof Error && err.message === "UNAUTHORIZED") return "Not authorised.";
  return "Something went wrong. Please try again.";
}
