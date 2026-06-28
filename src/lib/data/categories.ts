import type { Category } from "@/types";
import { img } from "@/lib/images";

export const categories: Category[] = [
  {
    slug: "pashmina-shawls",
    name: "Pashmina Shawls",
    tagline: "The soul of Kashmir, woven by hand",
    description:
      "Spun from the down of the Changthangi goat at 14,000 feet and woven on wooden looms, our Pashmina shawls carry the GI seal of authenticity.",
    image: img("cat-pashmina"),
    group: "Apparel & Textiles",
  },
  {
    slug: "kashmiri-suits",
    name: "Kashmiri Suits",
    tagline: "Ashima & heritage ensembles",
    description:
      "Hand-embroidered suits in fine wool and silk, finished with Sozni and Aari needlework.",
    image: img("cat-suits"),
    group: "Apparel & Textiles",
  },
  {
    slug: "stoles-scarves",
    name: "Stoles & Scarves",
    tagline: "Everyday luxury, lightly worn",
    description:
      "Featherweight stoles and scarves in pashmina, silk and merino — the quiet finishing note to a wardrobe.",
    image: img("cat-stoles"),
    group: "Apparel & Textiles",
  },
  {
    slug: "wool",
    name: "Wool Products",
    tagline: "Warmth, the Himalayan way",
    description:
      "Handloom wool throws, mufflers and capes from the high pastures of Kashmir.",
    image: img("cat-wool"),
    group: "Apparel & Textiles",
  },
  {
    slug: "walnut-wood",
    name: "Walnut Wood Carvings",
    tagline: "Carved from a single grain",
    description:
      "Kashmiri walnut, the only walnut dense enough to carve in deep relief, shaped by chinar-leaf and lotus motifs.",
    image: img("cat-walnut"),
    group: "Home & Craft",
  },
  {
    slug: "papier-mache",
    name: "Papier Mâché",
    tagline: "Painted poetry, layer by layer",
    description:
      "Hand-moulded and painted with squirrel-hair brushes in naqashi floral detail, then lacquered to a soft glow.",
    image: img("cat-papier"),
    group: "Home & Craft",
  },
  {
    slug: "copperware",
    name: "Copperware",
    tagline: "The hammered tradition of the old city",
    description:
      "Engraved samovars and serveware from the coppersmiths of downtown Srinagar.",
    image: img("cat-copper"),
    group: "Home & Craft",
  },
  {
    slug: "carpets",
    name: "Carpets",
    tagline: "Knotted dreams underfoot",
    description:
      "Hand-knotted silk and wool carpets, each a season of a weaver's life rendered in colour.",
    image: img("cat-carpet"),
    group: "Home & Craft",
  },
  {
    slug: "home-decor",
    name: "Home Decor",
    tagline: "The valley, brought home",
    description:
      "Cushions, table linen and objets that bring Kashmiri craft into everyday living.",
    image: img("cat-decor"),
    group: "Home & Craft",
  },
  {
    slug: "gifts",
    name: "Gift Collections",
    tagline: "Heirlooms, beautifully given",
    description:
      "Curated gift sets in handmade walnut boxes — for weddings, festivals and milestones.",
    image: img("cat-gifts"),
    group: "Gifting",
  },
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}
