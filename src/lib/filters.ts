import type { Product } from "@/types";

export interface ShopFilters {
  category?: string;
  craft?: string;
  material?: string;
  color?: string;
  maxPrice?: number;
  inStock?: boolean;
  sort?: string;
  q?: string;
}

export const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "New Arrivals" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
] as const;

export function filterProducts(products: Product[], f: ShopFilters): Product[] {
  let result = products.filter((p) => {
    if (f.category && p.category !== f.category) return false;
    if (f.craft && p.craft !== f.craft) return false;
    if (f.material && !p.material.toLowerCase().includes(f.material.toLowerCase())) return false;
    if (f.color && !p.colors.includes(f.color)) return false;
    if (f.maxPrice && p.price > f.maxPrice) return false;
    if (f.inStock && !p.available) return false;
    if (f.q) {
      const q = f.q.toLowerCase();
      const hay = `${p.name} ${p.craft} ${p.material} ${p.category}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  switch (f.sort) {
    case "price-asc":
      result = [...result].sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      result = [...result].sort((a, b) => b.price - a.price);
      break;
    case "rating":
      result = [...result].sort((a, b) => b.rating - a.rating);
      break;
    case "newest":
      result = [...result].sort((a, b) => Number(!!b.newArrival) - Number(!!a.newArrival));
      break;
    default:
      result = [...result].sort((a, b) => Number(!!b.bestSeller) - Number(!!a.bestSeller));
  }
  return result;
}

export function facets(products: Product[]) {
  const crafts = [...new Set(products.map((p) => p.craft))].sort();
  const materials = [...new Set(products.map((p) => p.material))].sort();
  const colors = [...new Set(products.flatMap((p) => p.colors))].sort();
  const maxPrice = Math.max(...products.map((p) => p.price));
  return { crafts, materials, colors, maxPrice };
}
