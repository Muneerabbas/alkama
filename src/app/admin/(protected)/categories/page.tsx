import { listAdminCategories } from "@/services/admin-categories";
import { CategoriesManager } from "@/components/admin/categories-manager";

export const metadata = { title: "Categories" };

export default async function AdminCategoriesPage() {
  const categories = await listAdminCategories();
  return <CategoriesManager categories={categories} />;
}
