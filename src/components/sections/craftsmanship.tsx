import Link from "next/link";
import { Sparkles, Feather, Frame, Palette, TreePine, Hammer, Grid3x3 } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const crafts = [
  {
    name: "Sozni",
    icon: Sparkles,
    description: "The finest needle embroidery on earth — a thousand stitches to the inch, the reverse as flawless as the front.",
    href: "/shop?craft=Sozni",
  },
  {
    name: "Aari",
    icon: Feather,
    description: "Flowing hook-embroidery that draws gardens of almond and chinar across wool and silk.",
    href: "/shop?craft=Aari",
  },
  {
    name: "Kani",
    icon: Grid3x3,
    description: "Woven, never embroidered — hundreds of wooden tojis build the pattern thread by thread from a coded script.",
    href: "/shop?craft=Kani",
  },
  {
    name: "Papier Mâché",
    icon: Palette,
    description: "Moulded by hand and painted in naqashi florals with squirrel-hair brushes, then lacquered to a glow.",
    href: "/shop/papier-mache",
  },
  {
    name: "Walnut Wood",
    icon: TreePine,
    description: "Kashmir's dense walnut, the only walnut deep enough to carve in high relief, shaped by chinar motifs.",
    href: "/shop/walnut-wood",
  },
  {
    name: "Copperware",
    icon: Hammer,
    description: "Hammered and engraved in the old city's copper bazaar — samovars and serveware for everyday ritual.",
    href: "/shop/copperware",
  },
  {
    name: "Carpets",
    icon: Frame,
    description: "Hand-knotted silk and wool at up to 900 knots an inch — a weaver's seasons rendered in colour.",
    href: "/shop/carpets",
  },
];

export function Craftsmanship() {
  return (
    <section id="craftsmanship" className="border-y border-border bg-surface-muted/30 py-24 md:py-32">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="The Crafts"
          title="Seven traditions, one valley"
          description="Each piece we make belongs to a lineage of craft passed hand to hand across generations."
          align="center"
        />
        <div className="mx-auto mt-16 grid max-w-6xl gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {crafts.map((craft, i) => {
            const Icon = craft.icon;
            return (
              <Reveal as="article" key={craft.name} delay={i % 3}>
                <Link
                  href={craft.href}
                  className="group flex h-full flex-col gap-4 bg-background p-8 transition-colors duration-500 hover:bg-surface-muted/60"
                >
                  <Icon className="h-7 w-7 text-gold" strokeWidth={1.2} />
                  <h3 className="font-serif text-2xl">{craft.name}</h3>
                  <p className="text-sm leading-relaxed text-muted">{craft.description}</p>
                  <span className="mt-auto pt-2 text-xs uppercase tracking-[0.18em] text-foreground/60 transition-colors group-hover:text-gold">
                    Explore →
                  </span>
                </Link>
              </Reveal>
            );
          })}
          <div className="hidden bg-forest p-8 text-[hsl(40_30%_94%)] lg:flex lg:flex-col lg:justify-center">
            <p className="font-serif text-2xl leading-tight">Made entirely by hand.</p>
            <p className="mt-3 text-sm text-white/70">No two pieces are ever the same.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
