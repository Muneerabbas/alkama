import { listOrders } from "@/services/admin-orders";
import { OrdersTable } from "@/components/admin/orders-table";

export const metadata = { title: "Orders" };

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; status?: string }>;
}) {
  const sp = await searchParams;
  const data = await listOrders({
    page: Number(sp.page ?? "1") || 1,
    perPage: 12,
    status: sp.status ?? "all",
  });
  return <OrdersTable data={data} status={sp.status ?? "all"} />;
}
