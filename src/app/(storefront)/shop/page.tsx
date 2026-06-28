import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { ShopView } from "@/components/features/shop/shop-view";

export const metadata: Metadata = {
  title: "Shop All — Pashmina, Embroidery & Kashmiri Craft",
  description:
    "Browse the full Alkama atelier: Pashmina shawls, Sozni and Aari embroidery, Kani weaves, walnut wood, papier-mâché, copperware and carpets.",
};

export default function ShopPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Atelier"
        title="All Pieces"
        description="Everything we make, by hand, in the Kashmir valley."
        crumbs={[{ name: "Shop", href: "/shop" }]}
      />
      <Suspense fallback={<div className="container-luxe py-24 text-center text-muted">Loading the atelier…</div>}>
        <ShopView />
      </Suspense>
    </>
  );
}
