import { Rating } from "@/components/ui/rating";
import { Reveal } from "@/components/ui/reveal";
import { getProductReviews } from "@/services/reviews";
import { reviews as fallbackReviews } from "@/lib/data/collections";
import type { Product } from "@/types";

export async function ProductReviews({ product }: { product: Product }) {
  const fetched = await getProductReviews(product.slug, 3);
  const sample = fetched.length ? fetched : fallbackReviews.slice(0, 3);
  return (
    <section id="reviews" className="border-t border-border">
      <div className="container-luxe grid gap-12 py-20 md:grid-cols-[320px_1fr] md:py-24">
        <Reveal>
          <span className="eyebrow">Reviews</span>
          <h2 className="mt-4 font-serif text-3xl md:text-4xl">Loved by clients</h2>
          <div className="mt-6 flex items-center gap-4">
            <span className="font-serif text-5xl">{product.rating.toFixed(1)}</span>
            <div>
              <Rating value={product.rating} showCount={false} />
              <p className="mt-1 text-xs text-muted">Based on {product.reviewCount} reviews</p>
            </div>
          </div>
        </Reveal>

        <div className="divide-y divide-border">
          {sample.map((r, i) => (
            <Reveal as="article" key={r.id} delay={i} className="py-6 first:pt-0">
              <div className="flex items-center justify-between">
                <Rating value={r.rating} showCount={false} />
                <span className="text-xs text-muted">
                  {new Date(r.date).toLocaleDateString("en-IN", { month: "long", year: "numeric" })}
                </span>
              </div>
              <p className="mt-3 font-display text-xl">{r.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{r.body}</p>
              <p className="mt-3 text-xs uppercase tracking-widest text-foreground/60">
                {r.author} · {r.location} · Verified purchase
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
