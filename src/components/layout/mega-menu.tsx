"use client";

import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import type { NavItem } from "@/lib/navigation";

export function MegaMenu({ item, open }: { item: NavItem; open: boolean }) {
  if (!item.columns) return null;
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-0 right-0 top-full z-40 border-t border-border bg-surface/95 backdrop-blur-xl"
        >
          <div className="container-luxe grid grid-cols-12 gap-10 py-12">
            <div className="col-span-7 grid grid-cols-2 gap-10">
              {item.columns.map((col) => (
                <div key={col.heading}>
                  <p className="eyebrow mb-5">{col.heading}</p>
                  <ul className="space-y-3">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="link-underline inline-block font-display text-xl text-foreground/80 transition-colors hover:text-foreground"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {item.feature && (
              <Link
                href={item.feature.href}
                className="group col-span-5 relative overflow-hidden"
              >
                <div className="relative aspect-[16/11] overflow-hidden">
                  <Image
                    src={item.feature.image}
                    alt={item.feature.title}
                    fill
                    sizes="40vw"
                    className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-7 text-[hsl(40_30%_94%)]">
                    <p className="eyebrow text-gold-soft">Featured</p>
                    <p className="mt-2 font-serif text-2xl">{item.feature.title}</p>
                    <p className="mt-1 text-sm text-white/70">{item.feature.subtitle}</p>
                  </div>
                </div>
              </Link>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
