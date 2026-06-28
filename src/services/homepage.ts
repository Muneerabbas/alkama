import "server-only";
import { connectDB } from "@/lib/db";
import { Homepage, type HomepageDoc } from "@/models/Homepage";
import { announcements as fallbackAnnouncements } from "@/lib/site";
import { img } from "@/lib/images";

export interface HeroContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
  image: string;
}

export interface HomepageContent {
  hero: HeroContent;
  announcements: string[];
}

const DEFAULT_HERO: HeroContent = {
  eyebrow: "Handwoven in Kashmir since 1934",
  title: "The quiet luxury of a thousand hands",
  subtitle:
    "Pashmina shawls, Sozni embroidery, walnut wood and copper — heirlooms shaped slowly, by master artisans of the valley.",
  primaryCtaText: "Shop the Collection",
  primaryCtaLink: "/shop",
  secondaryCtaText: "Discover Kashmir",
  secondaryCtaLink: "/about",
  image: img("hero", 2000, 2200),
};

/** Homepage content for the storefront, with sensible fallbacks. */
export async function getHomepageContent(): Promise<HomepageContent> {
  await connectDB();
  const doc = await Homepage.findOne({ key: "default" }).lean<HomepageDoc>();
  return {
    hero: { ...DEFAULT_HERO, ...(doc?.hero ?? {}) },
    announcements:
      doc?.announcements && doc.announcements.length
        ? doc.announcements
        : [...fallbackAnnouncements],
  };
}

/** Raw editable document for the admin editor. */
export async function getHomepageForAdmin(): Promise<HomepageContent> {
  return getHomepageContent();
}
