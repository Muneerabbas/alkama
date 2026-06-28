"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { Collection } from "@/types";

export function CollectionCard({
  collection,
  index = 0,
  aspect = "aspect-[4/5]",
}: {
  collection: Collection;
  index?: number;
  aspect?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: index * 0.1 }}
    >
      <Link href={`/collections/${collection.slug}`} className="group block">
        <div className={`relative ${aspect} overflow-hidden bg-surface-muted`}>
          <Image
            src={collection.image}
            alt={collection.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-7 text-[hsl(40_30%_94%)]">
            <p className="eyebrow text-gold-soft">{collection.tagline}</p>
            <div className="mt-2 flex items-end justify-between">
              <h3 className="font-serif text-2xl md:text-3xl">{collection.name}</h3>
              <ArrowUpRight className="h-6 w-6 -translate-y-1 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
