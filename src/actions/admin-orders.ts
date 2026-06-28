"use server";

import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/db";
import { Order, ORDER_STATUSES, PAYMENT_STATUSES } from "@/models/Order";
import { requireAdmin } from "@/lib/auth/session";
import type { ActionResult } from "./admin-products";

export async function updateOrderStatusAction(
  id: string,
  status?: string,
  paymentStatus?: string,
): Promise<ActionResult> {
  try {
    await requireAdmin();
    const patch: Record<string, string> = {};
    if (status && (ORDER_STATUSES as readonly string[]).includes(status)) patch.status = status;
    if (paymentStatus && (PAYMENT_STATUSES as readonly string[]).includes(paymentStatus))
      patch.paymentStatus = paymentStatus;
    if (Object.keys(patch).length === 0) return { ok: false, error: "Nothing to update." };

    await connectDB();
    const updated = await Order.findByIdAndUpdate(id, patch, { new: true });
    if (!updated) return { ok: false, error: "Order not found." };

    revalidatePath("/admin/orders");
    revalidatePath(`/admin/orders/${id}`);
    return { ok: true };
  } catch {
    return { ok: false, error: "Could not update order." };
  }
}
