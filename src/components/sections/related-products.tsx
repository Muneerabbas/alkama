import { ProductCard } from "@/components/features/product-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { getRelatedProducts } from "@/services/products";

export async function RelatedProducts({ slug }: { slug: string }) {
  const related = await getRelatedProducts(slug, 4);
  if (related.length === 0) return null;
  return (
    <section className="container-luxe py-20 md:py-24">
      <SectionHeading eyebrow="You May Also Love" title="Complete the story" align="center" />
      <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-4">
        {related.map((p, i) => (
          <ProductCard key={p.slug} product={p} index={i} />
        ))}
      </div>
    </section>
  );
}
