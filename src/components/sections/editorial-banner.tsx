"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { img } from "@/lib/images";

export function EditorialBanner() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden">
      <motion.div
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <Image
          src={img("editorial", 2000, 1400)}
          alt="A Kashmiri winter landscape with chinar trees"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/45" />
      </motion.div>

      <div className="container-luxe relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl text-[hsl(40_30%_94%)]"
        >
          <span className="eyebrow text-gold-soft">The Winter Edit</span>
          <h2 className="mt-5 font-serif text-4xl leading-[1.05] text-balance sm:text-5xl md:text-6xl">
            Wrapped in the warmth of the valley
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/80">
            As the chinar turns and the first snow settles, discover the shawls and throws made for
            Kashmir&apos;s long, beautiful winters.
          </p>
          <Button
            asChild
            size="lg"
            className="mt-9 bg-[hsl(40_30%_94%)] text-foreground hover:bg-white"
          >
            <Link href="/collections/the-pashmina-edit">Explore the edit</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
