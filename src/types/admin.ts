// Serialized (plain JSON) shapes returned by admin services to the admin UI.

export interface AdminProduct {
  id: string;
  name: string;
  slug: string;
  sku: string;
  category: string;
  craft: string;
  price: number;
  compareAtPrice: number | null;
  stock: number;
  lowStockAlert: number;
  status: "draft" | "published";
  featured: boolean;
  bestSeller: boolean;
  newArrival: boolean;
  thumbnail: string;
  images: { src: string; alt: string }[];
  createdAt: string;
  updatedAt: string;
}

export interface AdminCategory {
  id: string;
  name: string;
  slug: string;
  group: string;
  tagline: string;
  description: string;
  image: string;
  productCount?: number;
  isActive: boolean;
  order: number;
}

export interface AdminReview {
  id: string;
  productSlug: string;
  author: string;
  location: string;
  rating: number;
  title: string;
  body: string;
  approved: boolean;
  verified: boolean;
  createdAt: string;
}

export interface AdminCoupon {
  id: string;
  code: string;
  type: "percentage" | "fixed";
  value: number;
  minPurchase: number;
  usageLimit: number;
  usedCount: number;
  expiresAt: string | null;
  isActive: boolean;
  description: string;
}

export interface AdminOrderRow {
  id: string;
  orderNumber: string;
  email: string;
  customerName: string;
  itemCount: number;
  total: number;
  paymentStatus: string;
  status: string;
  createdAt: string;
}

export interface AdminCustomerRow {
  id: string;
  name: string;
  email: string;
  phone: string;
  ordersCount: number;
  totalSpent: number;
  lastOrderAt: string | null;
}

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  perPage: number;
  pages: number;
}

export interface DashboardStats {
  products: number;
  publishedProducts: number;
  lowStock: number;
  categories: number;
  orders: number;
  pendingOrders: number;
  customers: number;
  reviews: number;
  pendingReviews: number;
  revenue: number;
}
