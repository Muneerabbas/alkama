import { listCustomers } from "@/services/admin-customers";
import { formatPrice } from "@/lib/utils";

export const metadata = { title: "Customers" };

export default async function CustomersPage() {
  const customers = await listCustomers();

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-serif text-3xl">Customers</h1>
        <p className="mt-1 text-sm text-muted">{customers.length} total</p>
      </div>

      <div className="overflow-x-auto rounded-lg border border-border bg-surface">
        {customers.length === 0 ? (
          <div className="grid place-items-center gap-2 py-20 text-center">
            <p className="font-serif text-xl">No customers yet</p>
            <p className="text-sm text-muted">Customers are created automatically at checkout.</p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b border-border bg-surface-muted/50 text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-4 py-3 text-left">Customer</th>
                <th className="px-4 py-3 text-left">Phone</th>
                <th className="px-4 py-3 text-left">Orders</th>
                <th className="px-4 py-3 text-left">Lifetime spend</th>
                <th className="px-4 py-3 text-left">Last order</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {customers.map((c) => (
                <tr key={c.id} className="hover:bg-surface-muted/40">
                  <td className="px-4 py-3">
                    <p className="font-medium">{c.name}</p>
                    <p className="text-xs text-muted">{c.email}</p>
                  </td>
                  <td className="px-4 py-3 text-muted">{c.phone || "—"}</td>
                  <td className="px-4 py-3 tabular-nums">{c.ordersCount}</td>
                  <td className="px-4 py-3 tabular-nums">{formatPrice(c.totalSpent)}</td>
                  <td className="px-4 py-3 text-muted">
                    {c.lastOrderAt
                      ? new Date(c.lastOrderAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
                      : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
