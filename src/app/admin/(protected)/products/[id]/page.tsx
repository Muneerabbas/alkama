import { notFound } from "next/navigation";
import { getProductById } from "@/services/admin-products";
import { listAdminCategories } from "@/services/admin-categories";
import { ProductForm } from "@/components/admin/product-form";

export const metadata = { title: "Edit Product" };

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [product, categories] = await Promise.all([
    getProductById(id),
    listAdminCategories(),
  ]);
  if (!product) notFound();

  return <ProductForm categories={categories} initial={product} />;
}
