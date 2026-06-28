import "server-only";
import { connectDB } from "@/lib/db";
import { Order, type OrderDoc } from "@/models/Order";
import type { AdminOrderRow, Paginated } from "@/types/admin";

function toRow(doc: OrderDoc & { _id: unknown; createdAt?: Date }): AdminOrderRow {
  const addr = doc.shippingAddress;
  return {
    id: String(doc._id),
    orderNumber: doc.orderNumber,
    email: doc.email,
    customerName: addr ? `${addr.firstName ?? ""} ${addr.lastName ?? ""}`.trim() : doc.email,
    itemCount: (doc.items ?? []).reduce((n, i) => n + i.quantity, 0),
    total: doc.total,
    paymentStatus: doc.paymentStatus ?? "unpaid",
    status: doc.status ?? "pending",
    createdAt: doc.createdAt?.toISOString() ?? "",
  };
}

export async function listOrders(
  params: { page?: number; perPage?: number; status?: string } = {},
): Promise<Paginated<AdminOrderRow>> {
  await connectDB();
  const page = Math.max(1, params.page ?? 1);
  const perPage = Math.min(100, Math.max(1, params.perPage ?? 12));
  const query: Record<string, unknown> = {};
  if (params.status && params.status !== "all") query.status = params.status;

  const [docs, total] = await Promise.all([
    Order.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * perPage)
      .limit(perPage)
      .lean<OrderDoc[]>(),
    Order.countDocuments(query),
  ]);

  return {
    items: docs.map((d) => toRow(d as OrderDoc & { _id: unknown })),
    total,
    page,
    perPage,
    pages: Math.ceil(total / perPage) || 1,
  };
}

export async function getOrderById(id: string): Promise<Record<string, unknown> | null> {
  await connectDB();
  const doc = await Order.findById(id).lean();
  return doc ? JSON.parse(JSON.stringify(doc)) : null;
}
