"use client";

import { createContext, useContext, useMemo } from "react";
import type { Product } from "@/types";

interface CatalogContextValue {
  products: Product[];
  getBySlug: (slug: string) => Product | undefined;
}

const CatalogContext = createContext<CatalogContextValue | null>(null);

/**
 * Holds the storefront catalogue (fetched once on the server in the storefront
 * layout) so client islands — search, wishlist, recently-viewed, shop filters —
 * can read products without each making its own request.
 */
export function CatalogProvider({
  products,
  children,
}: {
  products: Product[];
  children: React.ReactNode;
}) {
  const value = useMemo<CatalogContextValue>(() => {
    const map = new Map(products.map((p) => [p.slug, p]));
    return { products, getBySlug: (slug) => map.get(slug) };
  }, [products]);

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  const ctx = useContext(CatalogContext);
  if (!ctx) throw new Error("useCatalog must be used within a CatalogProvider");
  return ctx;
}
