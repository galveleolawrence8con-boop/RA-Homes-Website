export interface CatalogCategory {
  title: string;
  description: string;
  items: readonly string[];
  image: "hero" | "charcoal" | "ripples" | "smooth";
}

export const catalogCategories: readonly CatalogCategory[] = [
  {
    title: "Hotel and corporate textiles",
    description: "Practical textile supply for hospitality, offices and commercial spaces.",
    items: [
      "Bed sheets",
      "Pillowcases and covers",
      "Mattress protectors",
      "Bed runners and skirts",
      "Sofa covers",
    ],
    image: "smooth",
  },
  {
    title: "Home textiles",
    description: "Personalized fabric accents that bring comfort and character to everyday spaces.",
    items: [
      "Sofa covers",
      "Curtains and drapes",
      "Cushion covers and throw pillows",
      "Table covers and runners",
      "Decorative textiles",
    ],
    image: "ripples",
  },
  {
    title: "Commercial and institutional supply",
    description:
      "Textile solutions and bulk orders for business and institutional requirements.",
    items: ["Doormats", "Bulk textile supplies", "Hospitality textile orders"],
    image: "charcoal",
  },
];
