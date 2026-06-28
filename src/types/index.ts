export type Craft =
  | "Sozni"
  | "Aari"
  | "Kani"
  | "Papier Mâché"
  | "Walnut Wood"
  | "Copperware"
  | "Carpet"
  | "Handloom";

export type CategorySlug =
  | "pashmina-shawls"
  | "kashmiri-suits"
  | "stoles-scarves"
  | "wool"
  | "walnut-wood"
  | "papier-mache"
  | "copperware"
  | "carpets"
  | "home-decor"
  | "gifts";

export interface Category {
  slug: CategorySlug;
  name: string;
  tagline: string;
  description: string;
  image: string;
  group: "Apparel & Textiles" | "Home & Craft" | "Gifting";
}

export interface ProductVariant {
  id: string;
  label: string;
  /** Optional hex swatch for colour variants. */
  swatch?: string;
  available: boolean;
}

export interface ProductImage {
  src: string;
  alt: string;
}

export interface Review {
  id: string;
  author: string;
  location: string;
  rating: number;
  title: string;
  body: string;
  date: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  craft: Craft;
  material: string;
  colors: string[];
  price: number;
  compareAtPrice?: number;
  currency: "INR";
  available: boolean;
  bestSeller?: boolean;
  newArrival?: boolean;
  rating: number;
  reviewCount: number;
  images: ProductImage[];
  variants: ProductVariant[];
  shortDescription: string;
  story: string;
  technique: string;
  dimensions: string;
  care: string[];
  region: string;
  artisanId: string;
  craftingTime: string;
  certificates: string[];
}

export interface Artisan {
  id: string;
  name: string;
  craft: Craft;
  village: string;
  yearsOfPractice: number;
  portrait: string;
  bio: string;
}

export interface Collection {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  productIds: string[];
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  variantId: string;
  variantLabel: string;
  quantity: number;
}
