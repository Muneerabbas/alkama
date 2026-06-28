// Shared option sets for admin dropdowns / selects.

export const CRAFTS = [
  "Sozni",
  "Aari",
  "Kani",
  "Jamawar",
  "Papier Mâché",
  "Walnut Wood",
  "Copperware",
  "Carpet",
  "Handloom",
  "Embroidered",
] as const;

export const COLOR_OPTIONS: { name: string; hex: string }[] = [
  { name: "Ivory", hex: "#F3EDE1" },
  { name: "Sand", hex: "#D8C7AE" },
  { name: "Walnut", hex: "#5C4433" },
  { name: "Forest", hex: "#2E4034" },
  { name: "Charcoal", hex: "#2A2826" },
  { name: "Saffron", hex: "#C8821F" },
  { name: "Rose", hex: "#C89A93" },
  { name: "Indigo", hex: "#34415E" },
];

export const REGIONS = [
  "Kashmir Valley, India",
  "Srinagar, Kashmir",
  "Kanihama, Kashmir",
  "Budgam, Kashmir",
  "Ishber, Kashmir",
  "Pampore, Kashmir",
  "Anantnag, Kashmir",
] as const;

export const PRODUCT_STATUSES = ["published", "draft"] as const;

export const CATEGORY_GROUPS = [
  "Apparel & Textiles",
  "Home & Craft",
  "Gourmet & Gifting",
  "Gifting",
] as const;
