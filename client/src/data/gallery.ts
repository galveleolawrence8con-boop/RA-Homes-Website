/** Project concepts from the design reference. Placeholder examples, not verified completed projects. */
export const galleryFilters = [
  ["all", "All projects"],
  ["residential", "Residential"],
  ["hospitality", "Hospitality"],
  ["corporate", "Corporate"],
] as const;

export type GalleryFilter = (typeof galleryFilters)[number][0];

export const galleryProjects = [
  { title: "Living room sofa", category: "residential", label: "Residential · Upholstery", description: "Worn fabric and flattened cushions replaced with new foam and a durable linen-look fabric." },
  { title: "Heirloom armchair", category: "residential", label: "Residential · Furniture restoration", description: "Frame repaired and refinished, then reupholstered to keep the original shape." },
  { title: "Hotel lobby seating", category: "hospitality", label: "Hospitality · Custom upholstery", description: "Lounge chairs reupholstered in a stain-resistant fabric chosen for heavy daily use." },
  { title: "Restaurant banquette", category: "hospitality", label: "Hospitality · Upholstery", description: "Booth seating rebuilt with firmer foam and easy-to-clean upholstery." },
  { title: "Office reception sofa", category: "corporate", label: "Corporate · Custom furniture", description: "Made-to-order sofa sized to the reception area and finished in company colors." },
  { title: "Boardroom chairs", category: "corporate", label: "Corporate · Furniture restoration", description: "A full set of chairs restored and reupholstered for a consistent look." },
] as const;
