import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductCard } from "@/components/features/product-card";
import { Button } from "@/components/ui/button";
import { getBestSellers } from "@/services/products";

export async function BestSellers() {
  const products = await getBestSellers();
  return (
    <section className="bg-surface-muted/40 py-24 md:py-32">
      <div className="container-luxe">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Most Treasured"
            title="The best sellers"
            description="The pieces our clients return to, again and again."
          />
          <Button asChild variant="link" className="hidden md:inline-flex">
            <Link href="/shop">View all pieces →</Link>
          </Button>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-4">
          {products.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
        <div className="mt-12 flex justify-center md:hidden">
          <Button asChild variant="outline">
            <Link href="/shop">View all pieces</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
