import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Clock } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { articles } from "@/lib/data/articles";

export const metadata: Metadata = {
  title: "Journal — Stories of Kashmiri Craft",
  description:
    "The Alkama Journal: editorial stories on Sozni, Kani, pashmina care, and the heritage of the Kashmir valley.",
};

export default function BlogPage() {
  const featured = articles.find((a) => a.featured) ?? articles[0];
  const rest = articles.filter((a) => a.slug !== featured.slug);

  return (
    <>
      <PageHeader
        eyebrow="The Journal"
        title="Stories from the valley"
        description="Field notes on craft, heritage and the art of living with the handmade."
        crumbs={[{ name: "Journal", href: "/blog" }]}
      />

      <div className="container-luxe py-16 md:py-24">
        {/* Featured */}
        <Reveal>
          <Link href={`/blog/${featured.slug}`} className="group grid gap-8 md:grid-cols-2 md:items-center">
            <div className="relative aspect-[16/11] overflow-hidden bg-surface-muted">
              <Image src={featured.cover} alt={featured.title} fill sizes="50vw" className="object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
            </div>
            <div>
              <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-gold">
                <span>{featured.category}</span>
                <span className="text-muted">·</span>
                <span className="flex items-center gap-1 text-muted">
                  <Clock className="h-3 w-3" /> {featured.readingTime} min
                </span>
              </div>
              <h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl group-hover:text-gold">
                {featured.title}
              </h2>
              <p className="mt-4 leading-relaxed text-muted">{featured.excerpt}</p>
              <span className="mt-6 inline-block text-xs uppercase tracking-[0.18em] text-foreground/60 group-hover:text-gold">
                Read article →
              </span>
            </div>
          </Link>
        </Reveal>

        {/* Grid */}
        <div className="mt-20 grid gap-x-8 gap-y-14 md:grid-cols-3">
          {rest.map((a, i) => (
            <Reveal as="article" key={a.slug} delay={i % 3}>
              <Link href={`/blog/${a.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden bg-surface-muted">
                  <Image src={a.cover} alt={a.title} fill sizes="33vw" className="object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
                </div>
                <div className="mt-5 flex items-center gap-3 text-xs uppercase tracking-widest text-gold">
                  <span>{a.category}</span>
                  <span className="flex items-center gap-1 text-muted">
                    <Clock className="h-3 w-3" /> {a.readingTime} min
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-xl leading-snug group-hover:text-gold">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{a.excerpt}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
