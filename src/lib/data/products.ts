import type { Product, ProductVariant } from "@/types";
import { img } from "@/lib/images";

const colorSwatch: Record<string, string> = {
  Ivory: "#F3EDE1",
  Sand: "#D8C7AE",
  Walnut: "#5C4433",
  Forest: "#2E4034",
  Charcoal: "#2A2826",
  Saffron: "#C8821F",
  Rose: "#C89A93",
  Indigo: "#34415E",
};

function colorVariants(colors: string[]): ProductVariant[] {
  return colors.map((c, i) => ({
    id: `color-${c.toLowerCase()}`,
    label: c,
    swatch: colorSwatch[c] ?? "#CCCCCC",
    available: i !== colors.length - 1 ? true : true,
  }));
}

function gallery(seed: string, count = 4) {
  return Array.from({ length: count }).map((_, i) => ({
    src: img(`${seed}-${i}`),
    alt: `Detail view ${i + 1}`,
  }));
}

type Draft = Partial<Product> &
  Pick<
    Product,
    | "slug"
    | "name"
    | "category"
    | "craft"
    | "material"
    | "colors"
    | "price"
    | "shortDescription"
    | "artisanId"
  >;

function build(d: Draft): Product {
  return {
    id: d.slug,
    currency: "INR",
    available: true,
    rating: 4.8,
    reviewCount: 24,
    compareAtPrice: undefined,
    images: gallery(d.slug),
    variants: colorVariants(d.colors),
    story:
      "Made over many weeks in a courtyard atelier of the Kashmir valley, this piece carries the unhurried rhythm of true handcraft — no two are ever identical.",
    technique: "Traditional Kashmiri handcraft, executed entirely by hand.",
    dimensions: "Standard atelier dimensions; slight variation is intrinsic to handwork.",
    care: [
      "Dry clean only, by a specialist",
      "Store folded in the muslin pouch provided",
      "Keep away from direct sunlight and perfume",
    ],
    region: "Kashmir Valley, India",
    craftingTime: "4–8 weeks",
    certificates: ["GI Authenticity", "Artisan-signed"],
    ...d,
  } as Product;
}

export const products: Product[] = [
  build({
    slug: "noor-sozni-pashmina",
    name: "Noor Sozni Pashmina Shawl",
    category: "pashmina-shawls",
    craft: "Sozni",
    material: "100% Changthangi Pashmina",
    colors: ["Ivory", "Sand", "Forest"],
    price: 48000,
    compareAtPrice: 56000,
    shortDescription:
      "A featherlight pashmina edged in fine Sozni needlework — a year in the making.",
    artisanId: "ghulam-rasool",
    bestSeller: true,
    rating: 5,
    reviewCount: 38,
    craftingTime: "10–14 months",
    dimensions: "200 × 100 cm",
    technique:
      "Hand-spun pashmina, loom-woven, then embroidered in Sozni — a needle technique so fine the reverse mirrors the front.",
    certificates: ["GI Pashmina Mark", "Sozni Handwork", "Artisan-signed"],
  }),
  build({
    slug: "chinar-kani-shawl",
    name: "Chinar Kani Shawl",
    category: "pashmina-shawls",
    craft: "Kani",
    material: "Pashmina & fine wool",
    colors: ["Walnut", "Saffron", "Indigo"],
    price: 92000,
    shortDescription:
      "A woven Kani masterpiece — the chinar in full autumn, thread by thread.",
    artisanId: "abdul-ahad",
    bestSeller: true,
    newArrival: true,
    rating: 5,
    reviewCount: 19,
    craftingTime: "14–20 months",
    dimensions: "210 × 105 cm",
    technique:
      "Woven on a wooden loom with hundreds of tojis following the coded taleem — the pattern is built into the cloth, never embroidered on top.",
  }),
  build({
    slug: "gulposh-aari-shawl",
    name: "Gulposh Aari Shawl",
    category: "pashmina-shawls",
    craft: "Aari",
    material: "Merino wool",
    colors: ["Rose", "Ivory", "Charcoal"],
    price: 21000,
    shortDescription:
      "Flowing Aari hook-embroidery in a garden of almond blossom.",
    artisanId: "haleema-bano",
    bestSeller: true,
    rating: 4.9,
    reviewCount: 52,
  }),
  build({
    slug: "shahkar-jamawar-stole",
    name: "Shahkar Jamawar Stole",
    category: "stoles-scarves",
    craft: "Kani",
    material: "Pashmina & silk",
    colors: ["Saffron", "Forest", "Walnut"],
    price: 34000,
    shortDescription:
      "A jewel-toned Jamawar stole, dense with woven florals border to border.",
    artisanId: "abdul-ahad",
    newArrival: true,
  }),
  build({
    slug: "wandar-merino-muffler",
    name: "Wandar Merino Muffler",
    category: "wool",
    craft: "Handloom",
    material: "Himalayan merino wool",
    colors: ["Charcoal", "Sand", "Forest"],
    price: 6800,
    shortDescription: "A handloom muffler for the deep valley winter — soft, warm, quietly grand.",
    artisanId: "ghulam-rasool",
    bestSeller: true,
    rating: 4.7,
    reviewCount: 64,
  }),
  build({
    slug: "ashima-sozni-suit",
    name: "Ashima Sozni Suit",
    category: "kashmiri-suits",
    craft: "Sozni",
    material: "Fine wool & cotton silk",
    colors: ["Ivory", "Rose", "Forest"],
    price: 28000,
    shortDescription:
      "An unstitched Ashima suit, neckline and hem alive with Sozni vines.",
    artisanId: "haleema-bano",
    newArrival: true,
    dimensions: "Unstitched · 2.5m kurta · 2.5m bottom · 2.25m dupatta",
  }),
  build({
    slug: "naqash-walnut-bowl",
    name: "Naqash Walnut Bowl",
    category: "walnut-wood",
    craft: "Walnut Wood",
    material: "Kashmiri walnut",
    colors: ["Walnut"],
    price: 9400,
    shortDescription:
      "A deep-relief walnut bowl carved with chinar leaves from a single block.",
    artisanId: "bashir-najar",
    dimensions: "Ø 24 cm × 9 cm",
    craftingTime: "3–5 weeks",
    care: ["Dust with a soft dry cloth", "Avoid water and direct heat", "Oil lightly once a year"],
    certificates: ["Kashmir Walnut Mark", "Artisan-signed"],
  }),
  build({
    slug: "gulzar-papier-mache-box",
    name: "Gulzar Papier Mâché Box",
    category: "papier-mache",
    craft: "Papier Mâché",
    material: "Papier-mâché, natural pigment, lacquer",
    colors: ["Saffron", "Indigo"],
    price: 4200,
    shortDescription:
      "A jewel box hand-painted in naqashi florals and finished in soft lacquer.",
    artisanId: "bashir-najar",
    newArrival: true,
    dimensions: "14 × 10 × 6 cm",
    craftingTime: "2–4 weeks",
  }),
  build({
    slug: "tabkh-copper-samovar",
    name: "Tabkh Copper Samovar",
    category: "copperware",
    craft: "Copperware",
    material: "Hand-hammered copper, tin lining",
    colors: ["Saffron"],
    price: 16500,
    shortDescription:
      "An engraved samovar from the old-city coppersmiths — for kahwa, kept warm.",
    artisanId: "bashir-najar",
    dimensions: "H 34 cm",
    craftingTime: "4–6 weeks",
    care: ["Polish with a copper cleaner", "Hand wash, dry immediately"],
  }),
  build({
    slug: "bagh-silk-carpet",
    name: "Bagh Silk Carpet",
    category: "carpets",
    craft: "Carpet",
    material: "Hand-knotted silk on silk",
    colors: ["Indigo", "Saffron", "Ivory"],
    price: 185000,
    compareAtPrice: 210000,
    shortDescription:
      "A garden carpet of 900 knots per square inch — a weaver's two-year devotion.",
    artisanId: "abdul-ahad",
    dimensions: "180 × 120 cm",
    craftingTime: "18–24 months",
    certificates: ["GI Kashmir Carpet", "Knot-count certified", "Artisan-signed"],
  }),
  build({
    slug: "chashm-e-bulbul-throw",
    name: "Chashm-e-Bulbul Wool Throw",
    category: "home-decor",
    craft: "Handloom",
    material: "Pure new wool",
    colors: ["Sand", "Charcoal", "Forest"],
    price: 12800,
    shortDescription:
      "A handloom throw in the 'nightingale's eye' twill — warmth as quiet décor.",
    artisanId: "ghulam-rasool",
    dimensions: "150 × 125 cm",
  }),
  build({
    slug: "meherbaan-gift-set",
    name: "Meherbaan Gift Set",
    category: "gifts",
    craft: "Sozni",
    material: "Pashmina stole, papier-mâché box, kahwa",
    colors: ["Ivory", "Saffron"],
    price: 26000,
    shortDescription:
      "A curated trio in a handmade walnut box — the valley, beautifully given.",
    artisanId: "haleema-bano",
    newArrival: true,
    craftingTime: "Assembled to order",
    certificates: ["Gift-ready", "Artisan-signed components"],
  }),
];

export function getAllProducts() {
  return products;
}

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string) {
  return products.filter((p) => p.category === category);
}

export function getBestSellers() {
  return products.filter((p) => p.bestSeller);
}

export function getNewArrivals() {
  return products.filter((p) => p.newArrival);
}

export function getRelatedProducts(slug: string, limit = 4) {
  const current = getProduct(slug);
  if (!current) return products.slice(0, limit);
  return products
    .filter((p) => p.slug !== slug && p.category === current.category)
    .concat(products.filter((p) => p.slug !== slug && p.category !== current.category))
    .slice(0, limit);
}
