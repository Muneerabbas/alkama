import "server-only";
import { connectDB } from "@/lib/db";
import { Customer, type CustomerDoc } from "@/models/Customer";
import type { AdminCustomerRow } from "@/types/admin";

export async function listCustomers(): Promise<AdminCustomerRow[]> {
  await connectDB();
  const docs = await Customer.find().sort({ totalSpent: -1, createdAt: -1 }).lean<CustomerDoc[]>();
  return docs.map((d) => {
    const doc = d as CustomerDoc & { _id: unknown };
    return {
      id: String(doc._id),
      name: doc.name,
      email: doc.email,
      phone: doc.phone ?? "",
      ordersCount: doc.ordersCount ?? 0,
      totalSpent: doc.totalSpent ?? 0,
      lastOrderAt: doc.lastOrderAt ? new Date(doc.lastOrderAt).toISOString() : null,
    };
  });
}
