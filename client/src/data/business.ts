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
  { name: "Residential / condominium", description: "Sofas, headboards, chairs and home fabric accents.", serviceIndex: 0 },
  { name: "Hospitality", description: "Upholstery for hotels and resorts, including seating and headboards.", serviceIndex: 3 },
  { name: "Restaurants", description: "Dining chairs and custom restaurant seating made for the space.", serviceIndex: 3 },
  { name: "Corporate / commercial", description: "Office seating restoration and upholstery for commercial interiors.", serviceIndex: 1 },
] as const;
