import { listAdminCategories } from "@/services/admin-categories";
import { ProductForm } from "@/components/admin/product-form";

export const metadata = { title: "New Product" };

export default async function NewProductPage() {
  const categories = await listAdminCategories();
  return <ProductForm categories={categories} />;
}
