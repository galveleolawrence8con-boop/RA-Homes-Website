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
  privacyConsent: true;
}

export interface InquiryRecord extends InquiryDraft {
  reference: string;
  submittedAt: string;
}


export const textLimits = {
  customer: 100, company: 120, email: 254, phone: 24, contactMethod: 20,
  facebookContact: 160, segment: 100, service: 100, furniture: 120,
  dimensions: 100, material: 120, location: 120, description: 2400,
} as const;

type TextField = keyof typeof textLimits;
export type InquiryField = keyof InquiryDraft;
export type InquiryErrors = Partial<Record<InquiryField, string>>;
type InquiryValidationResult =
  | { valid: true; value: InquiryDraft }
  | { valid: false; error: string; fields: InquiryErrors };

const singleLineControls = /[\u0000-\u001f\u007f-\u009f]/u;
const multilineControls = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f]/u;
const emailPattern = /^[a-z0-9!#$%&'*+/=?^_{}|~-]+(?:\.[a-z0-9!#$%&'*+/=?^_{}|~-]+)*@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i;

function isValidEmail(value: string): boolean {
  return value.split("@")[0].length <= 64 && emailPattern.test(value);
}

function isValidPhone(value: string): boolean {
  return /^(?:09|\+639|639)\d{9}$/.test(value.replace(/[ ().-]/g, ""));
}

function isFacebookProfileUrl(value: string): boolean {
  try {
    const url = new URL(value.includes("://") ? value : "https://" + value);
    if (
      /[\s\\]/u.test(value) || url.protocol !== "https:" || url.username || url.password || url.port ||
      !["facebook.com", "www.facebook.com", "m.facebook.com", "fb.com", "m.me"].includes(url.hostname)
    ) return false;

    if (url.pathname === "/profile.php") return /^\d+$/.test(url.searchParams.get("id") ?? "");
    const slug = url.pathname.replace(/^\/|\/$/g, "");
    return /^[a-z0-9][a-z0-9.]{1,99}$/i.test(slug) &&
      !["login", "home.php", "help", "groups", "share", "sharer.php", "watch", "marketplace", "reel", "messages"].includes(slug.toLowerCase());
  } catch {
    return false;
  }
}

export function isMessengerDisplayName(value: string): boolean {
  return !isFacebookProfileUrl(value) && /^(?=.*\p{L})[\p{L}\p{M}\p{N} .’'_-]{2,160}$/u.test(value) &&
    !/^(?:www\.|(?:m\.)?facebook\.com$|fb\.com$|m\.me$)/i.test(value);
}

export function validateInquiry(input: unknown): InquiryValidationResult {
  const invalid = (fields: InquiryErrors = {}, error = "Check the highlighted fields and try again."): InquiryValidationResult =>
    ({ valid: false, error, fields });

  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    return invalid({}, "Send the inquiry details as a JSON object.");
  }

  const raw = input as Record<string, unknown>;
  if (Object.keys(raw).some((key) => !Object.hasOwn(textLimits, key) &&
    !["photoNames", "privacyConsent", "website"].includes(key))) {
    return invalid({}, "The inquiry contains an unexpected field.");
  }
  if (Object.hasOwn(raw, "website") && raw.website !== "") {
    return invalid({}, "The inquiry could not be accepted. Please reload the page and try again.");
  }

  const fields: InquiryErrors = {};
  const values = {} as Record<TextField, string>;
  for (const field of Object.keys(textLimits) as TextField[]) {
    const value = Object.hasOwn(raw, field) ? raw[field] : "";
    values[field] = typeof value === "string" ? value.trim() : "";
    if (typeof value !== "string" || (field === "description" ? multilineControls : singleLineControls).test(value)) {
      fields[field] = "Enter text without unsupported characters.";
    } else if (values[field].length > textLimits[field]) {
      fields[field] = "Use " + textLimits[field] + " characters or fewer.";
    }
  }

  const { customer, furniture, description, email, phone, contactMethod, facebookContact, segment, service } = values;
  if (customer.length < 2) fields.customer ??= "Enter your full name (at least 2 characters).";
  if (furniture.length < 2) fields.furniture ??= "Describe the furniture or space (at least 2 characters).";
  if (description.length < 10) fields.description ??= "Describe your project in at least 10 characters.";
  if (!permittedCustomerTypes.includes(segment as CustomerType)) fields.segment ??= "Select a customer type.";
  if (!permittedServices.includes(service as InquiryService)) fields.service ??= "Select a service or product.";
  if (!permittedContactMethods.includes(contactMethod as ContactMethod)) fields.contactMethod ??= "Choose a preferred contact method.";

  if ((email || contactMethod === "email") && !isValidEmail(email)) fields.email ??= "Enter a valid email address, such as name@example.com.";
  if ((phone || contactMethod === "phone") && !isValidPhone(phone)) fields.phone ??= "Enter a Philippine mobile number, such as 0917 123 4567 or +63 917 123 4567.";

  if (facebookContact || contactMethod === "facebook") {
    const profileUrl = isFacebookProfileUrl(facebookContact);
    const displayName = isMessengerDisplayName(facebookContact);
    if (!profileUrl && !displayName) fields.facebookContact ??= "Enter a Facebook profile URL or Messenger display name.";
    if (contactMethod === "facebook" && displayName && !isValidEmail(email) && !isValidPhone(phone)) {
      fields.facebookContact ??= "Add a valid email or mobile number alongside your Messenger display name.";
    }
  }

  const submittedPhotos = Object.hasOwn(raw, "photoNames") ? raw.photoNames : [];
  const photoNames: string[] = [];
  if (!Array.isArray(submittedPhotos) || submittedPhotos.length > 8) {
    fields.photoNames = "Choose up to 8 reference photos.";
  } else {
    for (const name of submittedPhotos) {
      if (typeof name !== "string" || !name.trim() || name.length > 200 || /[/\\]/.test(name) || singleLineControls.test(name)) {
        fields.photoNames = "Use photo file names of 1 to 200 characters without path separators.";
        break;
      }
      photoNames.push(name);
    }
  }
  if (raw.privacyConsent !== true) fields.privacyConsent = "Confirm how your inquiry will be stored before submitting.";
  if (Object.keys(fields).length) return invalid(fields);

  return {
    valid: true,
    value: {
      ...values,
      contactMethod: contactMethod as ContactMethod,
      segment: segment as CustomerType,
      service: service as InquiryService,
      photoNames,
      privacyConsent: true,
    },
  };
}
