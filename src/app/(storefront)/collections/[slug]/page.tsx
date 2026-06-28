import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/page-header";
import { ProductCard } from "@/components/features/product-card";
import { collections, getCollection } from "@/lib/data/collections";
import { getProduct } from "@/services/products";

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) return {};
  return {
    title: `${collection.name} — ${collection.tagline}`,
    description: collection.description,
    openGraph: { title: collection.name, description: collection.description, images: [collection.image] },
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();

  const items = (await Promise.all(collection.productIds.map((id) => getProduct(id)))).filter(
    Boolean,
  );

  return (
    <>
      <PageHeader
        eyebrow="Collection"
        title={collection.name}
        description={collection.description}
        image={collection.image}
        crumbs={[
          { name: "Collections", href: "/collections" },
          { name: collection.name, href: `/collections/${collection.slug}` },
        ]}
      />
      <div className="container-luxe grid grid-cols-2 gap-x-5 gap-y-12 py-16 md:grid-cols-4 md:py-24">
        {items.map((p, i) => (
          <ProductCard key={p!.slug} product={p!} index={i} />
        ))}
      </div>
    </>
  );
}
