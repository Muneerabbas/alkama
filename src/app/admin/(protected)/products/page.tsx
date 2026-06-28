import { listProducts } from "@/services/admin-products";
import { ProductsTable } from "@/components/admin/products-table";

export const metadata = { title: "Products" };

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; q?: string; status?: string }>;
}) {
  const sp = await searchParams;
  const page = Number(sp.page ?? "1") || 1;
  const query = sp.q ?? "";
  const status = (sp.status as "draft" | "published" | undefined) ?? "all";

  const data = await listProducts({
    page,
    perPage: 10,
    search: query || undefined,
    status,
  });

  return <ProductsTable data={data} query={query} status={status} />;
}
