import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { CollectionCard } from "@/components/features/collection-card";
import { collections } from "@/lib/data/collections";

export const metadata: Metadata = {
  title: "Collections — Curated Edits of Kashmiri Craft",
  description:
    "Explore Alkama's curated collections: the Pashmina Edit, the Home Atelier, and the Wedding Trousseau.",
};

export default function CollectionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Curated Edits"
        title="Collections"
        description="Considered groupings of our finest work — each an entry point into the house."
        crumbs={[{ name: "Collections", href: "/collections" }]}
      />
      <div className="container-luxe grid gap-6 py-16 md:grid-cols-2 md:py-24">
        {collections.map((c, i) => (
          <CollectionCard key={c.slug} collection={c} index={i} aspect="aspect-[16/11]" />
        ))}
      </div>
    </>
  );
}
