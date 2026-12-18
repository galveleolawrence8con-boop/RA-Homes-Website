export const permittedServices = [
  "Upholstery services",
  "Furniture restoration",
  "Custom furniture upholstery",
  "Custom fabrication and special projects",
  "Textile products",
  "Other / not sure",
] as const;

export const permittedCustomerTypes = [
  "Hospitality and food service businesses",
  "Corporate and commercial clients",
  "Property developers and managers",
  "Interior designers and contractors",
  "Premium residential clients",
] as const;

export const permittedContactMethods = ["email", "phone", "facebook"] as const;

export type InquiryService = (typeof permittedServices)[number];
export type CustomerType = (typeof permittedCustomerTypes)[number];
export type ContactMethod = (typeof permittedContactMethods)[number];

export interface InquiryDraft {
  customer: string;
  company: string;
  email: string;
  phone: string;
  contactMethod: ContactMethod | "";
  facebookContact: string;
  segment: CustomerType | "";
  service: InquiryService | "";
  furniture: string;
  dimensions: string;
  material: string;
  location: string;
  description: string;
  photoNames: string[];
}

export interface InquiryRecord extends InquiryDraft {
  reference: string;
  submittedAt: string;
}

export interface InquiryValidationSuccess {
  valid: true;
  value: InquiryDraft;
}

export interface InquiryValidationFailure {
  valid: false;
  error: string;
  field?: keyof InquiryDraft;
}

export type InquiryValidationResult = InquiryValidationSuccess | InquiryValidationFailure;

const limits: Record<keyof Omit<InquiryDraft, "photoNames">, number> = {
  customer: 100,
  company: 120,
  email: 254,
  phone: 24,
  contactMethod: 20,
  facebookContact: 160,
  segment: 100,
  service: 100,
  furniture: 120,
  dimensions: 100,
  material: 120,
  location: 120,
  description: 2400,
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function isValidEmail(email: string): boolean {
  return email.length <= limits.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return /^[\d\s()+.-]{7,24}$/.test(phone) && digits.length >= 7 && digits.length <= 15;
}

function isFacebookProfileUrl(value: string): boolean {
  try {
    const normalizedUrl = /^[a-z]+:\/\//i.test(value) ? value : `https://${value}`;
    const url = new URL(normalizedUrl);
    return (
      url.protocol === "https:" &&
      ["facebook.com", "www.facebook.com", "m.facebook.com", "fb.com", "m.me"].includes(
        url.hostname.toLowerCase(),
      )
    );
  } catch {
    return false;
  }
}

function looksLikeUrl(value: string): boolean {
  return /^(?:https?:\/\/|www\.|(?:m\.)?facebook\.com\/|m\.me\/)/i.test(value);
}

export function validateInquiry(input: unknown): InquiryValidationResult {
  if (!isRecord(input)) {
    return { valid: false, error: "Inquiry details are invalid." };
  }

  const photoNamesInput = input.photoNames;
  if (photoNamesInput !== undefined && (!Array.isArray(photoNamesInput) || photoNamesInput.some((name) => typeof name !== "string"))) {
    return { valid: false, error: "Reference photo names must be a list of file names." };
  }
  const photoNames = Array.isArray(photoNamesInput) ? photoNamesInput.map((name) => name.trim()) : [];
  const value: InquiryDraft = {
    customer: readText(input.customer),
    company: readText(input.company),
    email: readText(input.email),
    phone: readText(input.phone),
    contactMethod: readText(input.contactMethod) as ContactMethod | "",
    facebookContact: readText(input.facebookContact),
    segment: readText(input.segment) as CustomerType | "",
    service: readText(input.service) as InquiryService | "",
    furniture: readText(input.furniture),
    dimensions: readText(input.dimensions),
    material: readText(input.material),
    location: readText(input.location),
    description: readText(input.description),
    photoNames,
  };

  if (!value.customer) return { valid: false, error: "Enter your full name.", field: "customer" };
  if (!permittedCustomerTypes.includes(value.segment as CustomerType)) {
    return { valid: false, error: "Select a customer type.", field: "segment" };
  }
  if (!permittedServices.includes(value.service as InquiryService)) {
    return { valid: false, error: "Select a service or product.", field: "service" };
  }
  if (!value.furniture) return { valid: false, error: "Describe the furniture or space.", field: "furniture" };
  if (!value.description) return { valid: false, error: "Add a short project description.", field: "description" };
  if (!permittedContactMethods.includes(value.contactMethod as ContactMethod)) {
    return { valid: false, error: "Choose a preferred contact method.", field: "contactMethod" };
  }

  for (const [field, maximum] of Object.entries(limits) as [keyof typeof limits, number][]) {
    if (value[field].length > maximum) {
      return {
        valid: false,
        error: `Keep ${field === "customer" ? "your name" : field.replace(/[A-Z]/g, (letter) => ` ${letter.toLowerCase()}`)} under ${maximum} characters.`,
        field,
      };
    }
  }

  if (value.email && !isValidEmail(value.email)) {
    return { valid: false, error: "Enter a valid email address.", field: "email" };
  }
  if (value.phone && !isValidPhone(value.phone)) {
    return { valid: false, error: "Enter a valid mobile phone number.", field: "phone" };
  }

  if (value.contactMethod === "email" && !isValidEmail(value.email)) {
    return { valid: false, error: "Enter a valid email address for your preferred contact method.", field: "email" };
  }
  if (value.contactMethod === "phone" && !isValidPhone(value.phone)) {
    return { valid: false, error: "Enter a valid mobile phone number for your preferred contact method.", field: "phone" };
  }
  if (value.contactMethod === "facebook") {
    if (!value.facebookContact) {
      return { valid: false, error: "Add your Facebook profile URL or Messenger display name.", field: "facebookContact" };
    }
    const profileUrl = isFacebookProfileUrl(value.facebookContact);
    const displayName =
      !looksLikeUrl(value.facebookContact) &&
      value.facebookContact.length >= 2 &&
      value.facebookContact.length <= limits.facebookContact;
    if (!profileUrl && !displayName) {
      return { valid: false, error: "Enter a Facebook profile URL or Messenger display name.", field: "facebookContact" };
    }
    if (!profileUrl && !isValidEmail(value.email) && !isValidPhone(value.phone)) {
      return {
        valid: false,
        error: "A Messenger display name can be ambiguous. Add a valid email or mobile number too, or provide your Facebook profile URL.",
        field: "facebookContact",
      };
    }
  }

  if (photoNames.length > 8 || photoNames.some((name) => !name || name.length > 200 || /[\u0000-\u001f]/.test(name))) {
    return { valid: false, error: "Choose up to 8 reference photos with file names under 200 characters.", field: "photoNames" };
  }

  return { valid: true, value };
}
