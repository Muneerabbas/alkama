import "server-only";
import { connectDB } from "@/lib/db";
import { Product } from "@/models/Product";
import { Category } from "@/models/Category";
import { Order } from "@/models/Order";
import { Customer } from "@/models/Customer";
import { Review } from "@/models/Review";
import type { DashboardStats } from "@/types/admin";

export async function getDashboardStats(): Promise<DashboardStats> {
  await connectDB();

  const [
    products,
    publishedProducts,
    lowStock,
    categories,
    orders,
    pendingOrders,
    customers,
    reviews,
    pendingReviews,
    revenueAgg,
  ] = await Promise.all([
    Product.countDocuments(),
    Product.countDocuments({ status: "published" }),
    Product.countDocuments({ $expr: { $lte: ["$stock", "$lowStockAlert"] } }),
    Category.countDocuments(),
    Order.countDocuments(),
    Order.countDocuments({ status: "pending" }),
    Customer.countDocuments(),
    Review.countDocuments(),
    Review.countDocuments({ approved: false }),
    Order.aggregate<{ total: number }>([
      { $match: { paymentStatus: "paid" } },
      { $group: { _id: null, total: { $sum: "$total" } } },
    ]),
  ]);

  return {
    products,
    publishedProducts,
    lowStock,
    categories,
    orders,
    pendingOrders,
    customers,
    reviews,
    pendingReviews,
    revenue: revenueAgg[0]?.total ?? 0,
  };
}
