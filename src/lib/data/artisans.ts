import type { Artisan } from "@/types";
import { img } from "@/lib/images";

export const artisans: Artisan[] = [
  {
    id: "ghulam-rasool",
    name: "Ghulam Rasool",
    craft: "Sozni",
    village: "Kanihama",
    yearsOfPractice: 41,
    portrait: img("artisan-rasool", 900, 1100),
    bio: "A third-generation Sozni master, Ghulam Rasool can place over 1,000 stitches in a square inch. He learned the needle from his father at nine and has since trained more than thirty artisans in his courtyard atelier.",
  },
  {
    id: "haleema-bano",
    name: "Haleema Bano",
    craft: "Aari",
    village: "Srinagar",
    yearsOfPractice: 26,
    portrait: img("artisan-haleema", 900, 1100),
    bio: "One of the few women to lead her own Aari workshop, Haleema is known for her chinar-and-almond motifs that flow like calligraphy across a shawl's border.",
  },
  {
    id: "abdul-ahad",
    name: "Abdul Ahad",
    craft: "Kani",
    village: "Kanihama",
    yearsOfPractice: 35,
    portrait: img("artisan-ahad", 900, 1100),
    bio: "Abdul Ahad reads the taleem — the coded weaving script — by heart, guiding hundreds of wooden tojis to build a Kani shawl thread by thread over many months.",
  },
  {
    id: "bashir-najar",
    name: "Bashir Najar",
    craft: "Walnut Wood",
    village: "Ishber",
    yearsOfPractice: 38,
    portrait: img("artisan-bashir", 900, 1100),
    bio: "From a lineage of naqash carvers, Bashir works only Kashmiri walnut, coaxing chinar leaves and dragon motifs from a single dense block.",
  },
];

export function getArtisan(id: string) {
  return artisans.find((a) => a.id === id);
}
