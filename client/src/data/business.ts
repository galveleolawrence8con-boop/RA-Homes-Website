export const business = {
  name: "RA Home Accent and Upholstery Inc.",
  shortName: "RA HOME",
  descriptor: "ACCENT & UPHOLSTERY",
  address: "Lot 18 Crystal Homes, Abuab Rd., Guitnang Bayan 2, San Mateo, Rizal",
  serviceAreas:
    "Rizal, Metro Manila and nearby Luzon areas, with nationwide availability for large commercial projects.",
  facebookUrl: "https://www.facebook.com/RAhomeaccents/",
  email: "rahomeaccentandupholstery@yahoo.com",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Lot+18+Crystal+Homes+Abuab+Road+Guitnang+Bayan+2+San+Mateo+Rizal",
  logoUrl: "/images/brand/ra-home-logo.png",
} as const;

export const projectSectors = [
  {
    name: "Residential / condominium",
    description: "Sofas, headboards, chairs and home fabric accents.",
    serviceIndex: 0,
    photo: { src: "/images/client/lounge-seat.webp", alt: "Gray upholstered seat on a timber and steel base beside potted plants", caption: "Upholstered seating" },
  },
  {
    name: "Hospitality",
    description: "Upholstery for hotels and resorts, including seating and headboards.",
    serviceIndex: 3,
    photo: { src: "/images/client/seating-arrangement.webp", alt: "Gray upholstered seating and timber benches arranged around a glass table", caption: "Lounge seating" },
  },
  {
    name: "Restaurants",
    description: "Dining chairs and custom restaurant seating made for the space.",
    serviceIndex: 3,
    photo: { src: "/images/client/counter-and-stools.webp", alt: "Tall timber counter paired with black-framed stools", caption: "Counter and stools" },
  },
  {
    name: "Corporate / commercial",
    description: "Office seating restoration and upholstery for commercial interiors.",
    serviceIndex: 1,
    photo: { src: "/images/client/office-desk.webp", alt: "Timber-topped office desk with a black cabinet and metal frame", caption: "Office desk" },
  },
] as const;
