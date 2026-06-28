"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useUI } from "@/store/ui";
import { useCatalog } from "@/components/providers/catalog-provider";
import { formatPrice } from "@/lib/utils";

const SUGGESTIONS = ["Pashmina", "Sozni", "Kani", "Walnut", "Gift", "Carpet"];

export function SearchOverlay() {
  const drawer = useUI((s) => s.drawer);
  const close = useUI((s) => s.close);
  const open = drawer === "search";
  const { products } = useCatalog();
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.craft.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.category.includes(q),
      )
      .slice(0, 6);
  }, [query, products]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[80] bg-background/95 backdrop-blur-xl"
        >
          <div className="container-luxe flex h-20 items-center justify-end">
            <button
              type="button"
              aria-label="Close search"
              onClick={close}
              className="grid h-11 w-11 place-items-center text-muted hover:text-foreground"
            >
              <X className="h-6 w-6" strokeWidth={1.4} />
            </button>
          </div>
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="container-luxe mx-auto max-w-3xl pt-10"
          >
            <div className="flex items-center gap-4 border-b border-foreground/20 pb-4">
              <Search className="h-6 w-6 text-muted" strokeWidth={1.2} />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search shawls, crafts, objects…"
                className="w-full bg-transparent font-display text-2xl outline-none placeholder:text-muted/60 sm:text-3xl"
              />
            </div>

            {!query && (
              <div className="mt-6 flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => setQuery(s)}
                    className="border border-border px-4 py-1.5 text-xs uppercase tracking-widest text-muted transition-colors hover:border-foreground hover:text-foreground"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {query && results.length === 0 && (
              <p className="mt-8 text-sm text-muted">No pieces match &ldquo;{query}&rdquo;.</p>
            )}

            <ul className="mt-6 max-h-[60vh] divide-y divide-border overflow-y-auto">
              {results.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/product/${p.slug}`}
                    onClick={close}
                    className="group flex items-center gap-4 py-4"
                  >
                    <div className="relative aspect-square w-14 shrink-0 overflow-hidden bg-surface-muted">
                      <Image src={p.images[0].src} alt={p.name} fill sizes="56px" className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <p className="font-display text-lg group-hover:text-gold">{p.name}</p>
                      <p className="text-xs uppercase tracking-widest text-muted">{p.craft}</p>
                    </div>
                    <span className="text-sm tabular-nums text-muted">{formatPrice(p.price)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
