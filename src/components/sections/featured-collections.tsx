import { SectionHeading } from "@/components/ui/section-heading";
import { CollectionCard } from "@/components/features/collection-card";
import { collections } from "@/lib/data/collections";

export function FeaturedCollections() {
  return (
    <section className="container-luxe py-24 md:py-32">
      <SectionHeading
        eyebrow="Curated Edits"
        title="Collections to live with"
        description="Three ways into the house — the shawls, the home, and the pieces made for giving."
      />
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {collections.map((c, i) => (
          <CollectionCard key={c.slug} collection={c} index={i} />
        ))}
      </div>
    </section>
  );
}
