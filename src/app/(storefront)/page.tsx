import { Hero } from "@/components/sections/hero";
import { FeaturedCollections } from "@/components/sections/featured-collections";
import { BestSellers } from "@/components/sections/best-sellers";
import { Story } from "@/components/sections/story";
import { Craftsmanship } from "@/components/sections/craftsmanship";
import { ArtisanSpotlight } from "@/components/sections/artisan-spotlight";
import { NewArrivals } from "@/components/sections/new-arrivals";
import { EditorialBanner } from "@/components/sections/editorial-banner";
import { Reviews } from "@/components/sections/reviews";
import { InstagramGallery } from "@/components/sections/instagram-gallery";
import { JsonLd } from "@/components/seo/json-ld";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { getHomepageContent } from "@/services/homepage";

export default async function Home() {
  const { hero } = await getHomepageContent();
  return (
    <>
      <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
      <Hero content={hero} />
      <FeaturedCollections />
      <BestSellers />
      <Story />
      <Craftsmanship />
      <ArtisanSpotlight />
      <NewArrivals />
      <EditorialBanner />
      <Reviews />
      <InstagramGallery />
    </>
  );
}
