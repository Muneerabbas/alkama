"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { HeroContent } from "@/services/homepage";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero({ content }: { content: HeroContent }) {
  return (
    <section className="relative h-[92vh] min-h-[640px] w-full overflow-hidden">
      <motion.div
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease }}
        className="absolute inset-0"
      >
        <Image
          src={content.image}
          alt="A Kashmiri artisan at work on a handwoven shawl"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/55" />
      </motion.div>

      <div className="container-luxe relative flex h-full flex-col items-center justify-center text-center text-[hsl(40_30%_94%)]">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.3 }}
          className="eyebrow text-gold-soft"
        >
          {content.eyebrow}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease, delay: 0.45 }}
          className="mt-6 max-w-4xl font-serif text-4xl leading-[1.05] tracking-tight text-balance sm:text-6xl md:text-7xl"
        >
          {content.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease, delay: 0.65 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-white/80"
        >
          {content.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease, delay: 0.85 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <Button asChild size="lg" className="bg-[hsl(40_30%_94%)] text-foreground hover:bg-white">
            <Link href={content.primaryCtaLink}>{content.primaryCtaText}</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-white/40 text-white hover:bg-white hover:text-foreground"
          >
            <Link href={content.secondaryCtaLink}>{content.secondaryCtaText}</Link>
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.4, duration: 1 }, y: { repeat: Infinity, duration: 2.4 } }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70"
      >
        <ArrowDown className="h-5 w-5" strokeWidth={1.2} />
      </motion.div>
    </section>
  );
}
