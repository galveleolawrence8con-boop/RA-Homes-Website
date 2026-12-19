export interface ServiceDefinition {
  title: string;
  displayTitle: string;
  description: string;
  items: readonly string[];
  quoteHint: string;
}

export const services: readonly ServiceDefinition[] = [
  {
    title: "Upholstery services",
    displayTitle: "Reupholstery",
    description:
      "Recover sofas, chairs and headboards, or replace worn fillings for a more comfortable seat.",
    items: [
      "Sofa and chair reupholstery",
      "Headboards and wall panels",
      "Foam replacement",
      "Frame repair and reinforcement",
    ],
    quoteHint: "Tell us which pieces need recovering and whether the cushioning or frame needs attention.",
  },
  {
    title: "Furniture restoration",
    displayTitle: "Furniture restoration",
    description:
      "Repair and refurbish worn furniture for homes, hotels, restaurants and offices.",
    items: [
      "Sofa restoration",
      "Office furniture repair",
      "Hotel and restaurant seating",
      "Refurbishment",
    ],
    quoteHint: "Describe the furniture’s current condition and which parts are damaged or worn.",
  },
  {
    title: "Custom furniture upholstery",
    displayTitle: "Made-to-order upholstery",
    description:
      "Commission upholstered furniture or panels made to suit your space.",
    items: [
      "Custom sofas and chairs",
      "Custom headboards",
      "Upholstered bed frames",
      "Decorative panels",
    ],
    quoteHint: "Share your preferred dimensions, fabric and design if you have them.",
  },
  {
    title: "Custom fabrication and special projects",
    displayTitle: "Fabrication and special projects",
    description:
      "Plan custom seating and upholstery for larger residential or commercial spaces.",
    items: [
      "Hotels and resorts",
      "Restaurant seating",
      "Corporate furniture",
      "Condominium and residential projects",
    ],
    quoteHint: "Include the type of space, quantities and target schedule if known.",
  },
];
