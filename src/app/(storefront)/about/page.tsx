import type { Metadata } from "next";
import Image from "next/image";
import { Leaf, HandHeart, Award, Mountain } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { artisans } from "@/lib/data/artisans";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "Our Heritage — The House of Alkama",
  description:
    "The story of Alkama: the history of Kashmiri craft, our artisans, our mission, values and commitment to sustainability.",
};

const values = [
  { icon: HandHeart, title: "Made by hand", body: "Every piece is crafted entirely by hand, with no machine shortcuts. We pay for hours, not haste." },
  { icon: Award, title: "Fairly sourced", body: "We work directly with artisans, paying above-market rates and naming every maker we represent." },
  { icon: Leaf, title: "Naturally made", body: "Natural fibres, vegetable dyes and traditional methods that have respected the land for centuries." },
  { icon: Mountain, title: "Rooted in place", body: "Born of one valley. We protect the geographical heritage that makes Kashmiri craft singular." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Since 1934"
        title="The unhurried house of Kashmir"
        description="Four generations devoted to the slow, exacting beauty of handcraft."
        image={img("about-hero", 2000, 1200)}
        crumbs={[{ name: "Heritage", href: "/about" }]}
      />

      {/* History */}
      <section className="container-luxe py-20 md:py-28">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-20">
          <Reveal>
            <span className="eyebrow">Our History</span>
            <h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">
              From a Srinagar courtyard to the world
            </h2>
            <div className="mt-6 space-y-5 leading-relaxed text-muted">
              <p>
                Alkama began in 1934 as a single family of weavers working beneath a chinar tree in
                downtown Srinagar. What started as shawls for the valley&apos;s winters became, over
                generations, a quiet devotion to preserving Kashmir&apos;s rarest crafts.
              </p>
              <p>
                Today we collaborate with master artisans across the valley — from the Sozni
                embroiderers of Kanihama to the coppersmiths of the old city — bringing their work to
                those who treasure the handmade.
              </p>
            </div>
          </Reveal>
          <Reveal delay={1} className="relative aspect-[4/5] overflow-hidden bg-surface-muted">
            <Image src={img("about-history", 1000, 1250)} alt="Archival image of Kashmiri weavers" fill sizes="50vw" className="object-cover" />
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section id="sustainability" className="border-y border-border bg-surface-muted/30 py-20 md:py-28">
        <div className="container-luxe">
          <SectionHeading eyebrow="What We Stand For" title="Our values" align="center" />
          <div className="mt-14 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <Reveal as="article" key={v.title} delay={i % 4} className="h-full">
                  <div className="flex h-full flex-col gap-4 bg-background p-8">
                    <Icon className="h-7 w-7 text-gold" strokeWidth={1.2} />
                    <h3 className="font-serif text-xl">{v.title}</h3>
                    <p className="text-sm leading-relaxed text-muted">{v.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Artisans */}
      <section id="artisans" className="container-luxe py-20 md:py-28">
        <SectionHeading
          eyebrow="The Hands"
          title="Meet our artisans"
          description="We believe a maker should never be anonymous. These are some of the people behind our work."
        />
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {artisans.map((a, i) => (
            <Reveal as="article" key={a.id} delay={i % 4}>
              <div className="relative aspect-[4/5] overflow-hidden bg-surface-muted">
                <Image src={a.portrait} alt={a.name} fill sizes="(max-width:768px) 50vw, 25vw" className="object-cover" />
              </div>
              <h3 className="mt-4 font-serif text-xl">{a.name}</h3>
              <p className="text-xs uppercase tracking-widest text-gold">
                {a.craft} · {a.village}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{a.bio}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Mission band */}
      <section id="authenticity" className="bg-forest py-20 text-center text-[hsl(40_30%_94%)] md:py-28">
        <div className="container-luxe mx-auto max-w-3xl">
          <Reveal>
            <span className="eyebrow text-gold-soft">Our Mission</span>
            <p className="mt-6 font-display text-2xl leading-snug md:text-3xl">
              To keep the slow, irreplaceable crafts of Kashmir alive — by giving their makers a
              global stage, a fair living, and the recognition their hands deserve.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
