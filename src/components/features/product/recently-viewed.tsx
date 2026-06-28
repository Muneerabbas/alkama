"use client";

import { useEffect } from "react";
import { ProductCard } from "@/components/features/product-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { useUI } from "@/store/ui";
import { useCatalog } from "@/components/providers/catalog-provider";
import { useHydrated } from "@/hooks/use-hydrated";

export function RecentlyViewed({ currentSlug }: { currentSlug: string }) {
  const add = useUI((s) => s.addRecentlyViewed);
  const recent = useUI((s) => s.recentlyViewed);
  const { getBySlug } = useCatalog();
  const hydrated = useHydrated();

  useEffect(() => {
    add(currentSlug);
  }, [currentSlug, add]);

  const items = recent
    .filter((s) => s !== currentSlug)
    .map(getBySlug)
    .filter(Boolean)
    .slice(0, 4);

  if (!hydrated || items.length === 0) return null;

  return (
    <section className="container-luxe py-20 md:py-24">
      <SectionHeading eyebrow="Continue Browsing" title="Recently viewed" />
      <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-4">
        {items.map((p, i) => (
          <ProductCard key={p!.slug} product={p!} index={i} />
        ))}
      </div>
    </section>
  );
}
