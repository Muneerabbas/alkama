import Link from "next/link";
import {
  Package,
  FolderTree,
  ShoppingCart,
  Users,
  Star,
  AlertTriangle,
  IndianRupee,
  ArrowRight,
} from "lucide-react";
import { getDashboardStats } from "@/services/stats";
import { listProducts } from "@/services/admin-products";
import { formatPrice } from "@/lib/utils";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const [stats, recent] = await Promise.all([
    getDashboardStats(),
    listProducts({ perPage: 5 }),
  ]);

  const cards = [
    { label: "Revenue", value: formatPrice(stats.revenue), icon: IndianRupee, href: "/admin/orders" },
    { label: "Products", value: stats.products, sub: `${stats.publishedProducts} published`, icon: Package, href: "/admin/products" },
    { label: "Orders", value: stats.orders, sub: `${stats.pendingOrders} pending`, icon: ShoppingCart, href: "/admin/orders" },
    { label: "Customers", value: stats.customers, icon: Users, href: "/admin/customers" },
    { label: "Categories", value: stats.categories, icon: FolderTree, href: "/admin/categories" },
    { label: "Reviews", value: stats.reviews, sub: `${stats.pendingReviews} pending`, icon: Star, href: "/admin/reviews" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl">Dashboard</h1>
        <p className="mt-1 text-sm text-muted">A snapshot of your atelier.</p>
      </div>

      {stats.lowStock > 0 && (
        <Link
          href="/admin/products?status=published"
          className="flex items-center gap-3 border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-800"
        >
          <AlertTriangle className="h-4 w-4" />
          {stats.lowStock} product{stats.lowStock > 1 ? "s are" : " is"} low on stock.
          <ArrowRight className="ml-auto h-4 w-4" />
        </Link>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <Link
              key={c.label}
              href={c.href}
              className="group rounded-lg border border-border bg-surface p-6 transition-colors hover:border-foreground/30"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.18em] text-muted">{c.label}</span>
                <Icon className="h-4 w-4 text-gold" strokeWidth={1.6} />
              </div>
              <p className="mt-3 font-serif text-3xl">{c.value}</p>
              {c.sub && <p className="mt-1 text-xs text-muted">{c.sub}</p>}
            </Link>
          );
        })}
      </div>

      <div className="rounded-lg border border-border bg-surface">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="font-serif text-xl">Recent products</h2>
          <Link href="/admin/products" className="text-xs uppercase tracking-widest text-gold hover:underline">
            View all
          </Link>
        </div>
        <ul className="divide-y divide-border">
          {recent.items.map((p) => (
            <li key={p.id}>
              <Link
                href={`/admin/products/${p.id}`}
                className="flex items-center gap-4 px-6 py-4 hover:bg-surface-muted/50"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.thumbnail} alt="" className="h-12 w-12 rounded object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{p.name}</p>
                  <p className="text-xs text-muted">
                    {p.sku} · {p.stock} in stock
                  </p>
                </div>
                <span className="text-sm tabular-nums">{formatPrice(p.price)}</span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[0.65rem] uppercase tracking-wide ${
                    p.status === "published"
                      ? "bg-forest/10 text-forest"
                      : "bg-surface-muted text-muted"
                  }`}
                >
                  {p.status}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
