import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Clock, ArrowLeft } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { NewsletterForm } from "@/components/features/newsletter-form";
import { articles, getArticle } from "@/lib/data/articles";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      images: [article.cover],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = articles.filter((a) => a.slug !== slug).slice(0, 3);

  return (
    <article>
      <div className="container-luxe pt-8">
        <Breadcrumbs
          items={[
            { name: "Journal", href: "/blog" },
            { name: article.title, href: `/blog/${article.slug}` },
          ]}
        />
      </div>

      {/* Header */}
      <header className="container-luxe mx-auto max-w-3xl pb-10 pt-10 text-center">
        <div className="flex items-center justify-center gap-3 text-xs uppercase tracking-widest text-gold">
          <span>{article.category}</span>
          <span className="flex items-center gap-1 text-muted">
            <Clock className="h-3 w-3" /> {article.readingTime} min read
          </span>
        </div>
        <h1 className="mt-5 font-serif text-4xl leading-[1.1] text-balance md:text-5xl">
          {article.title}
        </h1>
        <p className="mt-5 text-lg text-muted">{article.excerpt}</p>
        <p className="mt-6 text-xs uppercase tracking-widest text-muted">
          {article.author} ·{" "}
          {new Date(article.date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>
      </header>

      <div className="container-luxe relative mx-auto mb-12 aspect-[16/9] max-w-5xl overflow-hidden bg-surface-muted">
        <Image src={article.cover} alt={article.title} fill priority sizes="100vw" className="object-cover" />
      </div>

      {/* Body */}
      <div className="container-luxe mx-auto max-w-2xl">
        <div className="space-y-6 font-display text-xl leading-relaxed text-foreground/90">
          {article.body.map((para, i) => (
            <p key={i} className={i === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-6xl first-letter:leading-[0.8]" : ""}>
              {para}
            </p>
          ))}
        </div>

        <div className="mt-14 border-y border-border py-10 text-center">
          <p className="eyebrow">The Atelier Letter</p>
          <p className="mt-3 font-serif text-2xl">More stories, in your inbox</p>
          <div className="mx-auto mt-6 max-w-sm">
            <NewsletterForm />
          </div>
        </div>

        <Link href="/blog" className="mt-12 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to the Journal
        </Link>
      </div>

      {/* Related */}
      <section className="container-luxe mt-20 border-t border-border py-16">
        <p className="eyebrow mb-8">Keep Reading</p>
        <div className="grid gap-x-8 gap-y-12 md:grid-cols-3">
          {related.map((a) => (
            <Link key={a.slug} href={`/blog/${a.slug}`} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden bg-surface-muted">
                <Image src={a.cover} alt={a.title} fill sizes="33vw" className="object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
              </div>
              <h3 className="mt-4 font-serif text-lg group-hover:text-gold">{a.title}</h3>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
