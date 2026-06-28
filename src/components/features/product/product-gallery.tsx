"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Expand, X, ChevronLeft, ChevronRight } from "lucide-react";
import type { ProductImage } from "@/types";
import { cn } from "@/lib/utils";

export function ProductGallery({ images, name }: { images: ProductImage[]; name: string }) {
  const [active, setActive] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const frameRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setOrigin(`${x}% ${y}%`);
  };

  const go = (dir: 1 | -1) =>
    setActive((a) => (a + dir + images.length) % images.length);

  return (
    <div className="flex flex-col-reverse gap-4 md:flex-row">
      {/* Thumbnails */}
      <div className="flex gap-3 md:flex-col">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            aria-label={`View image ${i + 1}`}
            className={cn(
              "relative aspect-[3/4] w-16 shrink-0 overflow-hidden bg-surface-muted transition-opacity md:w-20",
              active === i ? "ring-1 ring-foreground" : "opacity-60 hover:opacity-100",
            )}
          >
            <Image src={img.src} alt={img.alt} fill sizes="80px" className="object-cover" />
          </button>
        ))}
      </div>

      {/* Main */}
      <div className="flex-1">
        <div
          ref={frameRef}
          onMouseEnter={() => setZoom(true)}
          onMouseLeave={() => setZoom(false)}
          onMouseMove={onMove}
          className="group relative aspect-[4/5] cursor-zoom-in overflow-hidden bg-surface-muted"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
            >
              <Image
                src={images[active].src}
                alt={images[active].alt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-300 ease-out"
                style={{ transform: zoom ? "scale(1.6)" : "scale(1)", transformOrigin: origin }}
              />
            </motion.div>
          </AnimatePresence>

          <button
            onClick={() => setFullscreen(true)}
            aria-label="View fullscreen"
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center bg-background/80 text-foreground opacity-0 backdrop-blur transition-opacity group-hover:opacity-100"
          >
            <Expand className="h-4 w-4" strokeWidth={1.4} />
          </button>

          {/* arrows on mobile */}
          <div className="absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between md:hidden">
            <button onClick={() => go(-1)} aria-label="Previous" className="grid h-9 w-9 place-items-center bg-background/80">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button onClick={() => go(1)} aria-label="Next" className="grid h-9 w-9 place-items-center bg-background/80">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen lightbox */}
      <AnimatePresence>
        {fullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4"
          >
            <button
              onClick={() => setFullscreen(false)}
              aria-label="Close"
              className="absolute right-5 top-5 grid h-11 w-11 place-items-center text-white/80 hover:text-white"
            >
              <X className="h-7 w-7" strokeWidth={1.2} />
            </button>
            <button onClick={() => go(-1)} aria-label="Previous" className="absolute left-4 grid h-12 w-12 place-items-center text-white/70 hover:text-white">
              <ChevronLeft className="h-8 w-8" />
            </button>
            <div className="relative h-[85vh] w-full max-w-4xl">
              <Image src={images[active].src} alt={images[active].alt} fill sizes="100vw" className="object-contain" />
            </div>
            <button onClick={() => go(1)} aria-label="Next" className="absolute right-4 grid h-12 w-12 place-items-center text-white/70 hover:text-white">
              <ChevronRight className="h-8 w-8" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
