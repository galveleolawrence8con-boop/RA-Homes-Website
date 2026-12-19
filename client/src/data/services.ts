import type { CardPhoto } from "../components/card-photo.js";

export interface ServiceDefinition {
  title: string;
  displayTitle: string;
  description: string;
  items: readonly string[];
  photo: CardPhoto;
  detailPhoto?: CardPhoto;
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
    photo: { src: "/images/client/upholstered-seat.webp", alt: "Gray upholstered seat with a timber edge and black metal base", caption: "Upholstered seat" },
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
    photo: { src: "/images/client/frame-detail.webp", alt: "Close-up of welded black metal bracing on a timber panel", caption: "Frame detail" },
    detailPhoto: { src: "/images/client/lounge-seat.webp", alt: "Gray upholstered bench with a timber and steel frame", caption: "Upholstered seating with a timber and steel frame" },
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
    photo: { src: "/images/client/rolling-bench.webp", alt: "Timber slat bench with a pale seat cushion and wheels", caption: "Cushioned timber bench" },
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
    photo: { src: "/images/client/timber-counter.webp", alt: "Timber-front counter with a black metal frame", caption: "Timber and steel counter" },
  },
];
