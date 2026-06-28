import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { img } from "@/lib/images";

export function Story() {
  return (
    <section className="container-luxe py-24 md:py-32">
      <div className="grid items-center gap-12 md:grid-cols-2 md:gap-20">
        <Reveal className="relative order-2 md:order-1">
          <div className="relative aspect-[4/5] overflow-hidden bg-surface-muted">
            <Image
              src={img("story-main", 1000, 1250)}
              alt="A weaver at a wooden loom in Kashmir"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -right-4 hidden aspect-square w-44 overflow-hidden border-8 border-background bg-surface-muted md:block lg:w-56">
            <Image
              src={img("story-detail", 500, 500)}
              alt="Detail of Sozni needlework"
              fill
              sizes="220px"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div className="order-1 md:order-2">
          <Reveal>
            <span className="eyebrow">The Story of Kashmir</span>
            <h2 className="mt-5 font-serif text-3xl leading-[1.1] text-balance sm:text-4xl md:text-5xl">
              Where the mountains teach patience
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-muted">
              <p>
                In the high valleys of Kashmir, craft is not an industry — it is inheritance. The
                wool of the Changthangi goat, combed by hand at fourteen thousand feet. The needle
                of the Sozni master, placing a thousand stitches in a single inch. The loom that
                takes a year to surrender one shawl.
              </p>
              <p>
                Alkama exists to carry this slowness forward — to bring the unhurried beauty of the
                valley to those who understand that the finest things cannot be rushed.
              </p>
            </div>
          </Reveal>
          <Reveal delay={2}>
            <Button asChild variant="outline" className="mt-9">
              <Link href="/about">Read our heritage</Link>
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
