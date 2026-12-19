import type { CardPhoto } from "../components/card-photo.js";

export interface CatalogCategory {
  title: string;
  description: string;
  items: readonly string[];
  photo: CardPhoto;
}

export const catalogCategories: readonly CatalogCategory[] = [
  {
    title: "Hotel and corporate textiles",
    description: "Practical textile supply for hospitality, offices and commercial spaces.",
    photo: { src: "/images/client/gold-fabric.webp", alt: "Close-up of folds in gold-toned fabric", caption: "Fabric detail" },
    items: [
      "Bed sheets",
      "Pillowcases and covers",
      "Mattress protectors",
      "Bed runners and skirts",
      "Sofa covers",
    ],
  },
  {
    title: "Home textiles",
    description: "Personalized fabric accents that bring comfort and character to everyday spaces.",
    photo: { src: "/images/client/charcoal-fabric.webp", alt: "Close-up of light catching folds in charcoal fabric", caption: "Fabric detail" },
    items: [
      "Sofa covers",
      "Curtains and drapes",
      "Cushion covers and throw pillows",
      "Table covers and runners",
      "Decorative textiles",
    ],
  },
  {
    title: "Commercial and institutional supply",
    description:
      "Textile solutions and bulk orders for business and institutional requirements.",
    photo: { src: "/images/client/bench-cushion.webp", alt: "Light bench cushion below a timber slat backrest", caption: "Bench cushion detail" },
    items: ["Doormats", "Bulk textile supplies", "Hospitality textile orders"],
  },
];
