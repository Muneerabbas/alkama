import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Rating } from "@/components/ui/rating";
import { getApprovedReviews } from "@/services/reviews";
import { reviews as fallbackReviews } from "@/lib/data/collections";

export async function Reviews() {
  const fetched = await getApprovedReviews(4);
  const reviews = fetched.length ? fetched : fallbackReviews;
  return (
    <section className="container-luxe py-24 md:py-32">
      <SectionHeading
        eyebrow="In Their Words"
        title="Trusted by collectors worldwide"
        align="center"
      />
      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {reviews.map((review, i) => (
          <Reveal as="article" key={review.id} delay={i % 4}>
            <figure className="flex h-full flex-col border border-border bg-surface p-7">
              <Rating value={review.rating} showCount={false} />
              <blockquote className="mt-4 flex-1">
                <p className="font-display text-xl leading-snug">{review.title}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{review.body}</p>
              </blockquote>
              <figcaption className="mt-6 text-xs uppercase tracking-[0.18em] text-foreground/60">
                {review.author} · {review.location}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
