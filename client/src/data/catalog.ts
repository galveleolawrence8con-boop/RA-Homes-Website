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

export interface CatalogProduct {
  title: string;
  category: string;
  /** Index of the matching entry in catalogCategories, used for the details link. */
  categoryIndex: number;
  description: string;
  photo: CardPhoto;
}

export interface TextileSwatch {
  name: string;
  material: string;
  color: string;
  photo: string;
}

/** Shell Canvas swatches from the supplied RA Homes outdoor fabric catalog. */
export const textileSwatches: readonly TextileSwatch[] = [
  { name: "Driftwood", material: "Shell Canvas", color: "Neutral", photo: "/images/textiles/driftwood.jpg" },
  { name: "Coral", material: "Shell Canvas", color: "Red", photo: "/images/textiles/coral.jpg" },
  { name: "Lagoon", material: "Shell Canvas", color: "Blue", photo: "/images/textiles/lagoon.jpg" },
  { name: "Midnight Harbor", material: "Shell Canvas", color: "Black", photo: "/images/textiles/midnight-harbor.jpg" },
  { name: "Anchor", material: "Shell Canvas", color: "Orange", photo: "/images/textiles/anchor.jpg" },
  { name: "Seafoam", material: "Shell Canvas", color: "Green", photo: "/images/textiles/seafoam.jpg" },
  { name: "Lantern", material: "Shell Canvas", color: "Yellow", photo: "/images/textiles/lantern.jpg" },
  { name: "Kelp", material: "Shell Canvas", color: "Green", photo: "/images/textiles/kelp.jpg" },
];

/** Illustrative product examples from the supplied design; confirm specifics with RA Home. */
export const catalogProducts: readonly CatalogProduct[] = [
  { title: "Decorative cushion covers", category: "Home textiles", categoryIndex: 1, description: "Accent cushions and covers to complement your interiors.", photo: { src: "/images/concept/cushions-living-room.webp", alt: "Cream sofa with navy and linen cushions beside a timber coffee table", caption: "Illustrative concept image" } },
  { title: "Curtains & drapery", category: "Home textiles", categoryIndex: 1, description: "Window treatments for a coordinated living space.", photo: { src: "/images/concept/curtains-living-room.webp", alt: "Living room with linen curtains, a cream sofa and a navy armchair", caption: "Illustrative concept image" } },
  { title: "Custom bedding & linens", category: "Home textiles", categoryIndex: 1, description: "Bedding and linen options tailored to your requirements.", photo: { src: "/images/concept/upholstered-headboard.webp", alt: "Bed with a channelled upholstered headboard and neutral bedding", caption: "Illustrative concept image" } },
  { title: "Hotel bed linens", category: "Hotel and corporate textiles", categoryIndex: 0, description: "Guest room textile solutions for comfort and presentation.", photo: { src: "/images/client/gold-fabric.webp", alt: "Close-up of folds in gold-toned fabric", caption: "Fabric detail" } },
  { title: "Hospitality seating textiles", category: "Hotel and corporate textiles", categoryIndex: 0, description: "Upholstered seating and cushion fabrics for guest spaces.", photo: { src: "/images/concept/restaurant-banquette.webp", alt: "Navy channelled banquette seating in a restaurant", caption: "Illustrative concept image" } },
  { title: "Commercial textile supply", category: "Commercial and institutional supply", categoryIndex: 2, description: "Textile and linen solutions for larger or bulk requirements.", photo: { src: "/images/concept/folded-fabrics.webp", alt: "Stack of folded linen and canvas fabrics in neutral, navy and gold", caption: "Illustrative concept image" } },
];
