import Image from "next/image";
import Link from "next/link";
import { MapPin, Clock, Award } from "lucide-react";
import type { Product, Artisan } from "@/types";
import { Accordion } from "@/components/ui/accordion";
import { Reveal } from "@/components/ui/reveal";

const FAQS = [
  {
    title: "How do I know this is authentic Kashmiri craft?",
    content:
      "Every piece carries a GI authenticity mark and is signed by the artisan who made it. We work directly with makers in the valley — no middlemen, no machine imitation.",
  },
  {
    title: "Why does the price vary so much between pieces?",
    content:
      "Price reflects hands and hours. A Sozni shawl can take a year of daily needlework; a Kani weave, longer still. You are paying for time, skill and rarity — not branding.",
  },
  {
    title: "Will my piece look exactly like the photographs?",
    content:
      "Because everything is made by hand, slight variations in colour and motif are natural and expected. They are the signature of authenticity, not a flaw.",
  },
  {
    title: "Do you ship internationally?",
    content:
      "Yes — we ship worldwide with insured, tracked delivery. Duties and taxes are calculated transparently at checkout.",
  },
];

export function ProductDetails({ product, artisan }: { product: Product; artisan?: Artisan }) {
  const accordionItems = [
    { title: "About this piece", content: <p>{product.story}</p> },
    { title: "Craft technique", content: <p>{product.technique}</p> },
    {
      title: "Materials & dimensions",
      content: (
        <ul className="space-y-2">
          <li><strong className="text-foreground">Material:</strong> {product.material}</li>
          <li><strong className="text-foreground">Dimensions:</strong> {product.dimensions}</li>
          <li><strong className="text-foreground">Region:</strong> {product.region}</li>
        </ul>
      ),
    },
    {
      title: "Care instructions",
      content: (
        <ul className="list-disc space-y-1.5 pl-5">
          {product.care.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      ),
    },
    {
      title: "Authenticity & certificates",
      content: (
        <ul className="space-y-1.5">
          {product.certificates.map((c) => (
            <li key={c} className="flex items-center gap-2">
              <Award className="h-4 w-4 text-gold" strokeWidth={1.4} /> {c}
            </li>
          ))}
        </ul>
      ),
    },
  ];

  return (
    <div className="border-t border-border bg-surface-muted/30">
      <div className="container-luxe grid gap-16 py-20 md:py-28 lg:grid-cols-2">
        {/* Storytelling */}
        <div>
          <Reveal>
            <span className="eyebrow">The Making</span>
            <h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">
              A piece with a provenance
            </h2>
          </Reveal>

          <Reveal delay={1}>
            <div className="mt-8 grid grid-cols-3 gap-4 border-y border-border py-6 text-center">
              <Stat icon={<MapPin className="h-5 w-5" />} label="Region" value={product.region.split(",")[0]} />
              <Stat icon={<Clock className="h-5 w-5" />} label="Time to make" value={product.craftingTime} />
              <Stat icon={<Award className="h-5 w-5" />} label="Craft" value={product.craft} />
            </div>
          </Reveal>

          <Reveal delay={2}>
            <div className="mt-8">
              <Accordion items={accordionItems} defaultOpen={0} />
            </div>
          </Reveal>
        </div>

        {/* Artisan + FAQ */}
        <div className="space-y-12">
          {artisan && (
            <Reveal>
              <p className="eyebrow mb-5">Meet the Artisan</p>
              <Link href="/about#artisans" className="group flex items-center gap-5 border border-border bg-background p-5">
                <div className="relative aspect-square w-24 shrink-0 overflow-hidden">
                  <Image src={artisan.portrait} alt={artisan.name} fill sizes="96px" className="object-cover" />
                </div>
                <div>
                  <p className="font-serif text-xl group-hover:text-gold">{artisan.name}</p>
                  <p className="text-xs uppercase tracking-widest text-muted">
                    {artisan.craft} Master · {artisan.village}
                  </p>
                  <p className="mt-2 line-clamp-2 text-sm text-muted">{artisan.bio}</p>
                </div>
              </Link>
            </Reveal>
          )}

          <Reveal delay={1}>
            <p className="eyebrow mb-5">Frequently Asked</p>
            <Accordion items={FAQS} />
          </Reveal>
        </div>
      </div>
    </div>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <span className="text-gold">{icon}</span>
      <span className="text-[0.6rem] uppercase tracking-widest text-muted">{label}</span>
      <span className="text-sm font-medium">{value}</span>
    </div>
  );
}
