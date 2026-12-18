export interface ServiceDefinition {
  title: string;
  description: string;
  items: readonly string[];
  image: "hero" | "charcoal" | "ripples" | "smooth";
}

export const services: readonly ServiceDefinition[] = [
  {
    title: "Upholstery services",
    description:
      "Refresh sofas, armchairs, dining chairs, headboards and wall panels with new materials, comfortable foam and skilled workmanship.",
    items: [
      "Sofa and chair reupholstery",
      "Headboards and wall panels",
      "Foam replacement",
      "Frame repair and reinforcement",
    ],
    image: "hero",
  },
  {
    title: "Furniture restoration",
    description:
      "Restore worn or damaged furniture for homes, hotels, restaurants and offices rather than replacing it.",
    items: [
      "Sofa restoration",
      "Office furniture repair",
      "Hotel and restaurant seating",
      "Refurbishment",
    ],
    image: "charcoal",
  },
  {
    title: "Custom furniture upholstery",
    description:
      "Made-to-order sofas, chairs, headboards, upholstered bed frames and decorative panels tailored to a client’s specifications.",
    items: [
      "Custom sofas and chairs",
      "Custom headboards",
      "Upholstered bed frames",
      "Decorative panels",
    ],
    image: "smooth",
  },
  {
    title: "Custom fabrication and special projects",
    description:
      "Custom upholstery solutions for larger hospitality, corporate, condominium and residential projects.",
    items: [
      "Hotels and resorts",
      "Restaurant seating",
      "Corporate furniture",
      "Condominium and residential projects",
    ],
    image: "ripples",
  },
];
