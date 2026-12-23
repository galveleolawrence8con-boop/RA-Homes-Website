export const business = {
  name: "RA Home Accent and Upholstery Inc.",
  shortName: "RA HOME",
  descriptor: "ACCENT & UPHOLSTERY",
  address: "Lot 18 Crystal Homes, Abuab Rd., Guitnang Bayan 2, San Mateo, Rizal",
  workshopHours: ["Monday–Friday, 8 am–5 pm", "Saturday and Sunday, closed"],
  serviceAreas:
    "Rizal, Metro Manila and nearby Luzon areas, with nationwide availability for large commercial projects.",
  facebookUrl: "https://www.facebook.com/RAhomeaccents/",
  messengerUrl: null as string | null,
  email: "rahomeaccentandupholstery@yahoo.com",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=14.6922889%2C121.132623",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3859.3588251507!2d121.13262299999998!3d14.6922889!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397bb1c71baa5c3%3A0xb4b3e2caf019fdea!2sRa%20Home%20Accents%20and%20Upholstery!5e0!3m2!1sen!2sph!4v1797657478849!5m2!1sen!2sph",
  logoUrl: "/images/brand/ra-home-logo.png",
  /** Gold wheel mark for navy backgrounds, from the supplied design. */
  logoGoldUrl: "/images/brand/ra-home-logo-gold.png",
} as const;

export const projectSectors = [
  {
    name: "Residential / condominium",
    description: "Sofas, headboards, chairs and home fabric accents.",
    photo: { src: "/images/client/lounge-seat.webp", alt: "Gray upholstered seat on a timber and steel base beside potted plants", caption: "Upholstered seating" },
  },
  {
    name: "Hospitality",
    description: "Upholstery for hotels and resorts, including seating and headboards.",
    photo: { src: "/images/client/seating-arrangement.webp", alt: "Gray upholstered seating and timber benches arranged around a glass table", caption: "Lounge seating" },
  },
  {
    name: "Restaurants",
    description: "Dining chairs and custom restaurant seating made for the space.",
    photo: { src: "/images/client/counter-and-stools.webp", alt: "Tall timber counter paired with black-framed stools", caption: "Counter and stools" },
  },
  {
    name: "Corporate / commercial",
    description: "Office seating restoration and upholstery for commercial interiors.",
    photo: { src: "/images/client/office-desk.webp", alt: "Timber-topped office desk with a black cabinet and metal frame", caption: "Office desk" },
  },
] as const;
