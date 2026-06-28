import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CartDrawer } from "@/components/layout/cart-drawer";
import { WishlistDrawer } from "@/components/layout/wishlist-drawer";
import { SearchOverlay } from "@/components/layout/search-overlay";
import { CookieBanner } from "@/components/layout/cookie-banner";
import { CatalogProvider } from "@/components/providers/catalog-provider";
import { getAllProducts } from "@/services/products";
import { getHomepageContent } from "@/services/homepage";

// Refresh the cached catalogue periodically (ISR-style).
export const revalidate = 60;

export default async function StorefrontLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Fetch the catalogue + announcement bar once on the server.
  const [products, { announcements }] = await Promise.all([
    getAllProducts(),
    getHomepageContent(),
  ]);

  return (
    <CatalogProvider products={products}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-foreground focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-widest focus:text-background"
      >
        Skip to content
      </a>
      <Header announcements={announcements} />
      <main id="main">{children}</main>
      <Footer />
      <CartDrawer />
      <WishlistDrawer />
      <SearchOverlay />
      <CookieBanner />
    </CatalogProvider>
  );
}
