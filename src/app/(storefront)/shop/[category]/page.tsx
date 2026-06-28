import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/page-header";
import { ShopView } from "@/components/features/shop/shop-view";
import { getCategory, getCategories } from "@/services/categories";

export const revalidate = 300;

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = await getCategory(category);
  if (!cat) return {};
  return {
    title: `${cat.name} — ${cat.tagline}`,
    description: cat.description,
    openGraph: { title: cat.name, description: cat.description, images: [cat.image] },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = await getCategory(category);
  if (!cat) notFound();

  return (
    <>
      <PageHeader
        eyebrow={cat.group}
        title={cat.name}
        description={cat.description}
        image={cat.image}
        crumbs={[
          { name: "Shop", href: "/shop" },
          { name: cat.name, href: `/shop/${cat.slug}` },
        ]}
      />
      <Suspense fallback={<div className="container-luxe py-24 text-center text-muted">Loading…</div>}>
        <ShopView lockedCategory={cat.slug} />
      </Suspense>
    </>
  );
}
