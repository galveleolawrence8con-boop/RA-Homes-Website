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
  "Residential / condominium",
  "Hospitality / food service",
  "Corporate / commercial",
] as const;

export const projectSectorDescriptions: Record<(typeof projectSectors)[number], string> = {
  "Residential / condominium": "Sofas, headboards, chairs and home fabric accents.",
  "Hospitality / food service": "Hotel upholstery, restaurant seating and hospitality textile supply.",
  "Corporate / commercial": "Office seating, furniture restoration and custom bulk projects.",
};
