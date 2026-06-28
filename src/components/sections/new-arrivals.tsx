import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductCard } from "@/components/features/product-card";
import { Button } from "@/components/ui/button";
import { getNewArrivals } from "@/services/products";

export async function NewArrivals() {
  const products = (await getNewArrivals()).slice(0, 4);
  return (
    <section className="container-luxe py-24 md:py-32">
      <SectionHeading
        eyebrow="Just Arrived"
        title="New to the atelier"
        description="The latest pieces off the loom and the carving bench."
        align="center"
      />
      <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-4">
        {products.map((p, i) => (
          <ProductCard key={p.slug} product={p} index={i} />
        ))}
      </div>
      <div className="mt-12 flex justify-center">
        <Button asChild variant="outline">
          <Link href="/shop?sort=newest">See all new arrivals</Link>
        </Button>
      </div>
    </section>
  );
}
