import { renderPageHeading } from "../components/headings.js";
import { escapeHtml } from "../components/html.js";
import { business } from "../data/business.js";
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
export function renderQuote(selectedService = ""): string {
  const serviceOptions = permittedServices
    .map((service) => `<option value="${escapeHtml(service)}" ${selectedService === service ? "selected" : ""}>${escapeHtml(service)}</option>`)
    .join("");
  const customerOptions = permittedCustomerTypes
    .map((customerType) => `<option value="${escapeHtml(customerType)}">${escapeHtml(customerType)}</option>`)
    .join("");
  const contactOptions = permittedContactMethods
    .map((method) => `<option value="${method}">${contactLabels[method]}</option>`)
    .join("");

  return `${renderPageHeading("Request a quotation", "Tell us about your upholstery, restoration or custom furniture project.")}<div class="pub-wrap pub-section quote-layout"><div class="quote-main"><div id="quoteAvailability" role="status">Checking form availability&hellip;</div><form id="quoteForm" class="quote-form" hidden novalidate>
    <fieldset class="quote-group"><legend>Project details</legend>
    <div class="pub-form-grid">
      ${field("service", "Service or product", '<select><option value="">Select a service</option>' + serviceOptions + '</select>', { required: true, full: true })}
      ${field("furniture", "Furniture / space", '<input placeholder="e.g. 3-seater sofa">', { required: true })}
      ${field("dimensions", "Measurements", '<input placeholder="e.g. 210 × 90 × 85 cm">')}
      ${field("material", "Preferred material", '<input placeholder="e.g. linen, leather, fabric">')}
      ${field("location", "Location", '<input placeholder="City / province">')}
      ${field("description", "Project description", '<textarea rows="5" placeholder="Tell us about the condition, quantity, design or other requirements."></textarea>', { required: true, full: true })}
    </div>
    </fieldset>
    <fieldset class="quote-group"><legend>Contact details</legend>
    <div class="pub-form-grid">
      ${field("customer", "Full name", '<input placeholder="Your name" autocomplete="name">', { required: true })}
      ${field("company", "Company / organization", '<input autocomplete="organization">')}
      ${field("contactMethod", "Preferred contact method", '<select><option value="">Select a contact method</option>' + contactOptions + '</select>', { required: true, full: true })}
      ${field("email", "Email", '<input type="email" placeholder="you@example.com" autocomplete="email">')}
      ${field("phone", "Mobile number", '<input type="tel" placeholder="0917 123 4567" autocomplete="tel">')}
      ${field("facebookContact", "Facebook profile URL / Messenger name", '<input autocomplete="off">', { full: true, hint: "If you prefer Messenger and enter a display name, include an email or mobile number as well." })}
      ${field("segment", "Customer type", '<select><option value="">Select customer type</option>' + customerOptions + '</select>', { required: true, full: true })}
    </div>
    </fieldset>
    <div class="quote-trap" hidden><label for="quote-website">Leave this field empty</label><input id="quote-website" name="website" autocomplete="off" tabindex="-1"></div>
    <div class="quote-consent">
      <label class="disclosure-check"><input id="quote-privacyConsent" type="checkbox" required name="privacyConsent" aria-describedby="quote-privacyConsent-error"><span>I agree that RA Home may use the information I provide to respond to this inquiry.<span class="required-mark" aria-hidden="true"> *</span></span></label>
      <span id="quote-privacyConsent-error" class="quote-field-error" hidden></span>
    </div>
    <div id="quoteError" role="alert" class="quote-error" aria-live="polite"></div>
    <div class="quote-submit"><button type="submit" class="pub-btn primary">Submit inquiry</button><p id="quoteProgress" role="status"></p></div>
  </form></div><aside class="quote-aside"><div><h2>Get in touch</h2><p>Have photos or questions about your project? Send them on Facebook.</p><a class="pub-btn light-outline" href="${business.facebookUrl}" target="_blank" rel="noopener noreferrer">Message on Facebook</a></div></aside></div>`;
}
