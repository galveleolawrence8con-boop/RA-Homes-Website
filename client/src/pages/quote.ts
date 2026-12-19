import { escapeHtml } from "../components/html.js";
import { renderEmailLink, renderFacebookLink } from "../components/contact-links.js";
import { catalogCategories } from "../data/catalog.js";
import { permittedContactMethods, permittedCustomerTypes, permittedServices, textLimits, type InquiryField } from "../../../shared/inquiry.js";

const contactLabels = {
  email: "Email",
  phone: "Mobile phone",
  facebook: "Facebook / Messenger",
} as const;

function field(
  name: InquiryField,
  label: string,
  control: string,
  { required = false, full = false, hint = "" } = {},
): string {
  const id = "quote-" + name;
  const describedBy = id + "-error" + (hint ? " " + id + "-hint" : "");
  const attributes = ' id="' + id + '" name="' + name + '" aria-describedby="' + describedBy + '"' +
    (required ? " required" : "") +
    (Object.hasOwn(textLimits, name) && !control.startsWith("<select")
      ? ' maxlength="' + textLimits[name as keyof typeof textLimits] + '"' : "");
  const input = control.replace(/^<\w+/, (tag) => tag + attributes);
  const marker = '<span class="required-mark" aria-hidden="true"' + (required ? "" : " hidden") + '> *</span>';
  return '<div class="quote-field' + (full ? " full" : "") + '">' +
    '<label for="' + id + '">' + label + marker + '</label>' + input +
    (hint ? '<small id="' + id + '-hint">' + hint + '</small>' : "") +
    '<span class="quote-field-error" id="' + id + '-error" hidden></span></div>';
}
export function renderQuote(selectedService = "", selectedCategory = ""): string {
  const serviceOptions = permittedServices
    .map((service) => `<option value="${escapeHtml(service)}" ${selectedService === service ? "selected" : ""}>${escapeHtml(service)}</option>`)
    .join("");
  const customerOptions = permittedCustomerTypes
    .map((customerType) => `<option value="${escapeHtml(customerType)}">${escapeHtml(customerType)}</option>`)
    .join("");
  const contactOptions = ["facebook", ...permittedContactMethods.filter((method) => method !== "facebook")] as const;
  const contactChoices = contactOptions
    .map((method) => `<option value="${method}">${contactLabels[method]}</option>`)
    .join("");
  const category = selectedService === "Textile products"
    ? catalogCategories.find((entry) => entry.title === selectedCategory)
    : undefined;

  return `<section class="pub-wrap pub-section quote-layout">
    <h1 class="content-title">Request a quote</h1>
    <div class="quote-columns">
    <aside class="quote-direct" aria-label="Contact RA Home">${renderFacebookLink()}${renderEmailLink()}</aside>
    <div class="quote-main"><div id="quoteAvailability" role="status">Checking form availability&hellip;</div><form id="quoteForm" class="quote-form" hidden novalidate>
    <fieldset class="quote-group"><legend>Service</legend>
      ${field("service", "What can we help with?", '<select><option value="">Select a service</option>' + serviceOptions + '</select>', { required: true })}
    </fieldset>
    <fieldset class="quote-group"><legend>Project details</legend>
    <div class="pub-form-grid">
      ${field("furniture", "Furniture, space or textiles", '<input' + (category ? ' value="' + escapeHtml(category.title) + '"' : '') + '>', { required: true })}
      ${field("location", "Location", '<input placeholder="City / province">')}
      ${field("description", "What do you need done?", '<textarea rows="4"></textarea>', { required: true, full: true, hint: "Include any requirements you already know." })}
    </div>
    <details class="quote-specs" id="quoteProjectSpecs">
      <summary>Measurements and material (optional)</summary>
      <div class="pub-form-grid">
        ${field("dimensions", "Measurements", '<input placeholder="e.g. 210 × 90 × 85 cm">')}
        ${field("material", "Preferred material", '<input>')}
      </div>
    </details>
    </fieldset>
    <fieldset class="quote-group"><legend>Contact details</legend>
    <div class="pub-form-grid">
      ${field("customer", "Full name", '<input placeholder="Your name" autocomplete="name">', { required: true })}
      ${field("company", "Company / organization", '<input autocomplete="organization">')}
      ${field("contactMethod", "Preferred contact method", '<select><option value="">Select a contact method</option>' + contactChoices + '</select>', { required: true, full: true })}
      ${field("email", "Email", '<input type="email" placeholder="you@example.com" autocomplete="email">')}
      ${field("phone", "Mobile number", '<input type="tel" placeholder="0917 123 4567" autocomplete="tel">')}
      ${field("facebookContact", "Facebook profile URL / Messenger name", '<input autocomplete="off">', { full: true, hint: "Using a display name? Add your email or mobile number so we can identify you." })}
      ${field("segment", "Customer type", '<select><option value="">Select customer type</option>' + customerOptions + '</select>', { required: true, full: true })}
    </div>
    </fieldset>
    <div class="quote-trap" hidden><label for="quote-website">Leave this field empty</label><input id="quote-website" name="website" autocomplete="off" tabindex="-1"></div>
    <div class="quote-consent">
      <label class="disclosure-check"><input id="quote-privacyConsent" type="checkbox" required name="privacyConsent" aria-describedby="quote-privacyConsent-error"><span>I agree that RA Home may use the information I provide to respond to this inquiry.<span class="required-mark" aria-hidden="true"> *</span></span></label>
      <span id="quote-privacyConsent-error" class="quote-field-error" hidden></span>
    </div>
    <div id="quoteError" role="alert" class="quote-error" aria-live="polite"></div>
    <div class="quote-submit"><button type="submit" class="pub-btn primary">Send inquiry</button><p id="quoteProgress" role="status"></p></div>
  </form></div></div></section>`;
}
