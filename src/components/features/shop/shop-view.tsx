"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { SlidersHorizontal, X, Check } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { ProductCard } from "@/components/features/product-card";
import { Button } from "@/components/ui/button";
import { useCatalog } from "@/components/providers/catalog-provider";
import { filterProducts, facets, SORT_OPTIONS, type ShopFilters } from "@/lib/filters";
import { formatPrice, cn } from "@/lib/utils";

const PAGE_SIZE = 8;
const colorHex: Record<string, string> = {
  Ivory: "#F3EDE1",
  Sand: "#D8C7AE",
  Walnut: "#5C4433",
  Forest: "#2E4034",
  Charcoal: "#2A2826",
  Saffron: "#C8821F",
  Rose: "#C89A93",
  Indigo: "#34415E",
};

export function ShopView({ lockedCategory }: { lockedCategory?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const { products: allProducts } = useCatalog();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [page, setPage] = useState(1);

  const f: ShopFilters = {
    category: lockedCategory ?? params.get("category") ?? undefined,
    craft: params.get("craft") ?? undefined,
    material: params.get("material") ?? undefined,
    color: params.get("color") ?? undefined,
    maxPrice: params.get("maxPrice") ? Number(params.get("maxPrice")) : undefined,
    inStock: params.get("inStock") === "1",
    sort: params.get("sort") ?? "featured",
    q: params.get("q") ?? undefined,
  };

  const { crafts, materials, colors, maxPrice } = useMemo(
    () => facets(allProducts),
    [allProducts],
  );
  const results = useMemo(() => filterProducts(allProducts, f), [allProducts, f]);
  const paged = results.slice(0, page * PAGE_SIZE);
  const hasMore = paged.length < results.length;

  const setParam = (key: string, value?: string | null) => {
    const next = new URLSearchParams(params.toString());
    if (!value) next.delete(key);
    else next.set(key, value);
    setPage(1);
    router.replace(`${pathname}?${next.toString()}`, { scroll: false });
  };

  const activeCount = [f.craft, f.material, f.color, f.maxPrice, f.inStock || undefined].filter(
    Boolean,
  ).length;

  const clearAll = () => {
    const next = new URLSearchParams();
    if (f.sort && f.sort !== "featured") next.set("sort", f.sort);
    router.replace(`${pathname}?${next.toString()}`, { scroll: false });
  };

  const FilterPanel = (
    <div className="space-y-8">
      <FilterGroup title="Craft">
        {crafts.map((c) => (
          <CheckRow key={c} label={c} active={f.craft === c} onClick={() => setParam("craft", f.craft === c ? null : c)} />
        ))}
      </FilterGroup>

      <FilterGroup title="Colour">
        <div className="flex flex-wrap gap-2.5">
          {colors.map((c) => (
            <button
              key={c}
              aria-label={c}
              aria-pressed={f.color === c}
              onClick={() => setParam("color", f.color === c ? null : c)}
              className={cn(
                "relative h-7 w-7 rounded-full ring-offset-2 ring-offset-background transition",
                f.color === c ? "ring-2 ring-gold" : "ring-1 ring-border hover:ring-foreground",
              )}
              style={{ backgroundColor: colorHex[c] ?? "#ccc" }}
            >
              {f.color === c && (
                <Check
                  className="absolute inset-0 m-auto h-3.5 w-3.5"
                  color={c === "Ivory" || c === "Sand" ? "#2A2826" : "#fff"}
                />
              )}
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Material">
        {materials.map((m) => (
          <CheckRow key={m} label={m} active={f.material === m} onClick={() => setParam("material", f.material === m ? null : m)} />
        ))}
      </FilterGroup>

      <FilterGroup title="Price">
        <input
          type="range"
          min={0}
          max={maxPrice}
          step={1000}
          value={f.maxPrice ?? maxPrice}
          onChange={(e) => setParam("maxPrice", e.target.value === String(maxPrice) ? null : e.target.value)}
          className="w-full accent-gold"
        />
        <p className="mt-2 text-xs text-muted">
          Up to {formatPrice(f.maxPrice ?? maxPrice)}
        </p>
      </FilterGroup>

      <FilterGroup title="Availability">
        <CheckRow label="In stock only" active={!!f.inStock} onClick={() => setParam("inStock", f.inStock ? null : "1")} />
      </FilterGroup>

      {activeCount > 0 && (
        <Button variant="link" size="sm" onClick={clearAll}>
          Clear all filters
        </Button>
      )}
    </div>
  );

  return (
    <div className="container-luxe py-10 md:py-14">
      {/* Toolbar */}
      <div className="flex items-center justify-between gap-4 border-b border-border pb-5">
        <p className="text-sm text-muted">
          <span className="text-foreground">{results.length}</span> pieces
        </p>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileOpen(true)}
            className="flex items-center gap-2 border border-border px-4 py-2 text-xs uppercase tracking-widest lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" /> Filters
            {activeCount > 0 && <span className="text-gold">({activeCount})</span>}
          </button>
          <label className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted">
            <span className="hidden sm:inline">Sort</span>
            <select
              value={f.sort}
              onChange={(e) => setParam("sort", e.target.value)}
              className="border border-border bg-background px-3 py-2 text-xs uppercase tracking-widest outline-none focus:border-gold"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="grid gap-10 pt-10 lg:grid-cols-[240px_1fr]">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-32">{FilterPanel}</div>
        </aside>

        {/* Grid */}
        <div>
          {results.length === 0 ? (
            <div className="grid place-items-center py-32 text-center">
              <p className="font-serif text-2xl">No pieces match your filters</p>
              <Button variant="outline" className="mt-6" onClick={clearAll}>
                Clear filters
              </Button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {paged.map((p, i) => (
                  <ProductCard key={p.slug} product={p} index={i} />
                ))}
              </div>
              {hasMore && (
                <div className="mt-16 flex justify-center">
                  <Button variant="outline" size="lg" onClick={() => setPage((p) => p + 1)}>
                    Load more
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="fixed left-0 top-0 z-[70] flex h-dvh w-[85%] max-w-sm flex-col bg-surface lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-border px-6 py-5">
                <span className="font-serif text-lg">Filters</span>
                <button onClick={() => setMobileOpen(false)} aria-label="Close filters">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-6">{FilterPanel}</div>
              <div className="border-t border-border p-4">
                <Button className="w-full" onClick={() => setMobileOpen(false)}>
                  Show {results.length} pieces
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="eyebrow mb-4">{title}</p>
      <div className="space-y-2.5">{children}</div>
    </div>
  );
}

function CheckRow({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className="flex w-full items-center gap-3 text-left text-sm text-muted transition-colors hover:text-foreground"
    >
      <span
        className={cn(
          "grid h-4 w-4 place-items-center border transition-colors",
          active ? "border-gold bg-gold text-white" : "border-border",
        )}
      >
        {active && <Check className="h-3 w-3" />}
      </span>
      <span className={active ? "text-foreground" : ""}>{label}</span>
    </button>
  );
}
