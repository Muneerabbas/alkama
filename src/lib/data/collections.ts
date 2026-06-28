import type { Collection, Review } from "@/types";
import { img } from "@/lib/images";

export const collections: Collection[] = [
  {
    slug: "the-pashmina-edit",
    name: "The Pashmina Edit",
    tagline: "Featherweight warmth, woven by hand",
    description:
      "Our most treasured shawls and stoles in pure Changthangi pashmina — the pieces an heirloom is built around.",
    image: img("coll-pashmina", 1600, 1000),
    productIds: ["noor-sozni-pashmina", "chinar-kani-shawl", "gulposh-aari-shawl", "shahkar-jamawar-stole"],
  },
  {
    slug: "the-home-atelier",
    name: "The Home Atelier",
    tagline: "Kashmir, brought into everyday living",
    description:
      "Walnut carving, papier-mâché, copper and handloom — craft for the table, the shelf and the floor.",
    image: img("coll-home", 1600, 1000),
    productIds: ["naqash-walnut-bowl", "gulzar-papier-mache-box", "tabkh-copper-samovar", "chashm-e-bulbul-throw"],
  },
  {
    slug: "the-wedding-trousseau",
    name: "The Wedding Trousseau",
    tagline: "Heirlooms for the most-given days",
    description:
      "Ceremonial weaves and gift sets chosen for weddings, festivals and milestones.",
    image: img("coll-wedding", 1600, 1000),
    productIds: ["bagh-silk-carpet", "meherbaan-gift-set", "ashima-sozni-suit", "chinar-kani-shawl"],
  },
];

export function getCollection(slug: string) {
  return collections.find((c) => c.slug === slug);
}

export const reviews: Review[] = [
  {
    id: "r1",
    author: "Anaïs R.",
    location: "Paris",
    rating: 5,
    title: "Worth every month it took to make",
    body: "The Sozni work is unbelievable up close — you can feel the hours in it. It arrived in the most beautiful walnut box.",
    date: "2026-04-18",
  },
  {
    id: "r2",
    author: "Devika M.",
    location: "Mumbai",
    rating: 5,
    title: "An heirloom, truly",
    body: "I bought the Kani shawl for my mother. The weave is so fine it looks painted. This is the real Kashmir.",
    date: "2026-03-02",
  },
  {
    id: "r3",
    author: "James W.",
    location: "London",
    rating: 5,
    title: "Quiet luxury at its best",
    body: "No logos, no noise — just extraordinary craft. The card signed by the artisan was a lovely touch.",
    date: "2026-02-11",
  },
  {
    id: "r4",
    author: "Sara K.",
    location: "Dubai",
    rating: 4.8,
    title: "Exceptional, and ethical",
    body: "Knowing the maker's name and village made it feel like more than a purchase. Beautifully packaged, swiftly shipped.",
    date: "2026-01-27",
  },
];
