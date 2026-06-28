import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { artisans } from "@/lib/data/artisans";

export function ArtisanSpotlight() {
  const artisan = artisans[0];
  return (
    <section className="bg-walnut text-[hsl(40_30%_94%)]">
      <div className="container-luxe grid items-stretch gap-0 md:grid-cols-2">
        <Reveal className="relative min-h-[420px] md:min-h-[620px]">
          <Image
            src={artisan.portrait}
            alt={`Portrait of ${artisan.name}`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </Reveal>

        <div className="flex flex-col justify-center px-2 py-16 md:px-14 md:py-24">
          <Reveal>
            <span className="eyebrow text-gold-soft">Artisan Spotlight</span>
            <h2 className="mt-5 font-serif text-3xl leading-tight md:text-5xl">{artisan.name}</h2>
            <p className="mt-2 text-sm uppercase tracking-[0.18em] text-white/60">
              {artisan.craft} Master · {artisan.village} · {artisan.yearsOfPractice} years at the needle
            </p>
          </Reveal>
          <Reveal delay={1}>
            <p className="mt-7 text-lg leading-relaxed text-white/80">{artisan.bio}</p>
          </Reveal>
          <Reveal delay={2}>
            <blockquote className="mt-8 border-l-2 border-gold-soft pl-5 font-display text-2xl italic leading-snug text-white/90">
              &ldquo;A shawl remembers the hand that made it. I want mine to be remembered for a
              hundred years.&rdquo;
            </blockquote>
          </Reveal>
          <Reveal delay={3}>
            <Button
              asChild
              variant="outline"
              className="mt-10 self-start border-white/40 text-white hover:bg-white hover:text-walnut"
            >
              <Link href="/about#artisans">Meet our artisans</Link>
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
