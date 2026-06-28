import { img } from "@/lib/images";

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readingTime: number;
  date: string;
  author: string;
  cover: string;
  featured?: boolean;
  body: string[];
}

export const articles: Article[] = [
  {
    slug: "the-thousand-stitch-shawl",
    title: "The thousand-stitch shawl: inside the art of Sozni",
    excerpt:
      "How a single Sozni shawl can take more than a year — and why that year is the point.",
    category: "Craft",
    readingTime: 6,
    date: "2026-05-20",
    author: "The Atelier",
    cover: img("blog-sozni", 1600, 1000),
    featured: true,
    body: [
      "There is a moment, in the workshops of Kanihama, when a shawl stops being cloth and starts becoming something else entirely. It is the moment the Sozni master picks up the needle.",
      "Sozni is the finest needle embroidery in the world. A master can place over a thousand stitches in a single square inch, working a design so precise that the reverse of the shawl mirrors the front. There is no machine that can imitate it, and there is no hurrying it.",
      "A fully embroidered Sozni shawl can take more than a year of daily work. The artisan does not see the finished piece for months. They work in faith — that the chinar leaves taking shape under their hands will, eventually, become a garden.",
      "When you hold a finished Sozni shawl to the light, you are holding a year of someone's life. That is not a marketing line. It is simply the arithmetic of the craft.",
    ],
  },
  {
    slug: "reading-the-taleem",
    title: "Reading the taleem: the secret language of Kani weaving",
    excerpt:
      "Before a Kani shawl is woven, it is written — in a coded script only weavers can read.",
    category: "Craft",
    readingTime: 5,
    date: "2026-04-12",
    author: "The Atelier",
    cover: img("blog-kani", 1600, 1000),
    body: [
      "A Kani shawl is not embroidered. It is woven — the pattern built into the very structure of the cloth, thread by thread, on a wooden loom.",
      "To do this, weavers follow the taleem: a coded script, passed down through generations, that tells them exactly which colour to weave and where. To an outsider it looks like nonsense. To a master, it is a complete map of the finished shawl.",
      "Hundreds of small wooden bobbins, called tojis, hang from the loom — one for each colour. The weaver moves them by hand, following the taleem, building perhaps an inch of cloth in a day.",
      "It is one of the slowest forms of weaving on earth. It is also one of the most beautiful.",
    ],
  },
  {
    slug: "caring-for-pashmina",
    title: "How to care for pashmina, so it lasts generations",
    excerpt:
      "A few simple rituals will keep a fine pashmina beautiful for decades — even centuries.",
    category: "Care Guide",
    readingTime: 4,
    date: "2026-03-08",
    author: "The Atelier",
    cover: img("blog-care", 1600, 1000),
    body: [
      "A true pashmina is an heirloom. Treated well, it will outlive you. Here is how to care for it.",
      "Never wash pashmina at home. Always entrust it to a specialist dry cleaner who understands fine fibres. Between wears, let it breathe — air it rather than washing it.",
      "Store it folded, never hung, in the muslin pouch it arrived in. Avoid plastic, which traps moisture, and keep it away from direct sunlight and perfume, both of which can fade and weaken the fibres.",
      "If it pills slightly, this is natural for fine wool — gently remove pills by hand. With these small rituals, your pashmina will only grow more beautiful with age.",
    ],
  },
  {
    slug: "the-chinar-and-the-craft",
    title: "The chinar and the craft: Kashmir's tree of life",
    excerpt:
      "Why the chinar leaf appears on almost everything we make — from shawls to walnut bowls.",
    category: "Heritage",
    readingTime: 5,
    date: "2026-02-02",
    author: "The Atelier",
    cover: img("blog-chinar", 1600, 1000),
    body: [
      "Look closely at Kashmiri craft and you will see one motif again and again: the chinar leaf, five-pointed, turning from green to fire.",
      "The chinar — a giant plane tree introduced centuries ago — is woven into the identity of the valley. Its leaves carpet the autumn, its shade hosts entire villages, and its silhouette has become shorthand for Kashmir itself.",
      "Artisans render it everywhere: embroidered on shawls, carved into walnut, painted onto papier-mâché, knotted into carpets. It is at once decoration and a kind of signature — a way of saying, this was made here, and nowhere else.",
      "To buy a piece marked with the chinar is to carry a small part of the valley with you.",
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
