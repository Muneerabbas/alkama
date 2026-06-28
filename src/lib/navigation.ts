import { img } from "@/lib/images";

export interface NavColumn {
  heading: string;
  links: { label: string; href: string }[];
}

export interface NavItem {
  label: string;
  href: string;
  columns?: NavColumn[];
  feature?: { title: string; subtitle: string; href: string; image: string };
}

export const mainNav: NavItem[] = [
  {
    label: "Shawls",
    href: "/shop/pashmina-shawls",
    columns: [
      {
        heading: "By Craft",
        links: [
          { label: "Sozni Embroidery", href: "/shop?craft=Sozni" },
          { label: "Aari Embroidery", href: "/shop?craft=Aari" },
          { label: "Kani Weave", href: "/shop?craft=Kani" },
          { label: "Jamawar", href: "/shop?craft=Kani&category=stoles-scarves" },
        ],
      },
      {
        heading: "By Type",
        links: [
          { label: "Pashmina Shawls", href: "/shop/pashmina-shawls" },
          { label: "Stoles & Scarves", href: "/shop/stoles-scarves" },
          { label: "Wool Products", href: "/shop/wool" },
          { label: "View all", href: "/shop" },
        ],
      },
    ],
    feature: {
      title: "The Pashmina Edit",
      subtitle: "Featherweight warmth, woven by hand",
      href: "/collections/the-pashmina-edit",
      image: img("nav-pashmina", 600, 760),
    },
  },
  {
    label: "Apparel",
    href: "/shop/kashmiri-suits",
    columns: [
      {
        heading: "Suits",
        links: [
          { label: "Ashima Suits", href: "/shop/kashmiri-suits" },
          { label: "Kashmiri Suits", href: "/shop/kashmiri-suits" },
          { label: "Embroidered Suits", href: "/shop?craft=Sozni&category=kashmiri-suits" },
        ],
      },
      {
        heading: "Accessories",
        links: [
          { label: "Stoles", href: "/shop/stoles-scarves" },
          { label: "Scarves", href: "/shop/stoles-scarves" },
          { label: "Mufflers", href: "/shop/wool" },
        ],
      },
    ],
  },
  {
    label: "Home & Craft",
    href: "/shop/home-decor",
    columns: [
      {
        heading: "Objects",
        links: [
          { label: "Walnut Wood", href: "/shop/walnut-wood" },
          { label: "Papier Mâché", href: "/shop/papier-mache" },
          { label: "Copperware", href: "/shop/copperware" },
        ],
      },
      {
        heading: "Living",
        links: [
          { label: "Carpets", href: "/shop/carpets" },
          { label: "Home Decor", href: "/shop/home-decor" },
          { label: "Throws & Cushions", href: "/shop/home-decor" },
        ],
      },
    ],
    feature: {
      title: "The Home Atelier",
      subtitle: "Kashmir, brought into everyday living",
      href: "/collections/the-home-atelier",
      image: img("nav-home", 600, 760),
    },
  },
  {
    label: "Collections",
    href: "/collections",
  },
  {
    label: "Gifts",
    href: "/shop/gifts",
  },
];

export const footerNav: NavColumn[] = [
  {
    heading: "Shop",
    links: [
      { label: "Pashmina Shawls", href: "/shop/pashmina-shawls" },
      { label: "Kashmiri Suits", href: "/shop/kashmiri-suits" },
      { label: "Walnut Wood", href: "/shop/walnut-wood" },
      { label: "Carpets", href: "/shop/carpets" },
      { label: "Gift Collections", href: "/shop/gifts" },
    ],
  },
  {
    heading: "The House",
    links: [
      { label: "Our Heritage", href: "/about" },
      { label: "The Artisans", href: "/about#artisans" },
      { label: "Sustainability", href: "/about#sustainability" },
      { label: "Journal", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Client Care",
    links: [
      { label: "Shipping & Delivery", href: "/contact#shipping" },
      { label: "Returns & Exchanges", href: "/contact#returns" },
      { label: "Authenticity", href: "/about#authenticity" },
      { label: "Care Guide", href: "/blog" },
      { label: "FAQ", href: "/contact#faq" },
    ],
  },
];
