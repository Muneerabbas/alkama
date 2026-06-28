import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ProductGallery } from "@/components/features/product/product-gallery";
import { PurchasePanel } from "@/components/features/product/purchase-panel";
import { ProductDetails } from "@/components/features/product/product-details";
import { ProductReviews } from "@/components/features/product/product-reviews";
import { RelatedProducts } from "@/components/sections/related-products";
import { RecentlyViewed } from "@/components/features/product/recently-viewed";
import { JsonLd } from "@/components/seo/json-ld";
import { getProduct, getAllProducts } from "@/services/products";
import { getArtisan } from "@/lib/data/artisans";
import { getCategory } from "@/services/categories";
import { productJsonLd } from "@/lib/seo";

// Revalidate product pages periodically (ISR).
export const revalidate = 60;

export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: product.images.map((i) => ({ url: i.src })),
      type: "website",
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const artisan = getArtisan(product.artisanId);
  const category = await getCategory(product.category);

  return (
    <>
      <JsonLd data={productJsonLd(product)} />

      <div className="container-luxe pt-8">
        <Breadcrumbs
          items={[
            { name: "Shop", href: "/shop" },
            ...(category ? [{ name: category.name, href: `/shop/${category.slug}` }] : []),
            { name: product.name, href: `/product/${product.slug}` },
          ]}
        />
      </div>

      <div className="container-luxe grid gap-10 py-10 lg:grid-cols-2 lg:gap-16">
        <ProductGallery images={product.images} name={product.name} />
        <PurchasePanel product={product} />
      </div>

      <ProductDetails product={product} artisan={artisan} />
      <ProductReviews product={product} />
      <RelatedProducts slug={product.slug} />
      <RecentlyViewed currentSlug={product.slug} />
    </>
  );
}
