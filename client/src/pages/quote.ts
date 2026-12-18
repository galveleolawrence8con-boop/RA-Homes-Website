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

  return `${renderPageHeading("Request a quotation", "Tell us about the piece, space or project you want to improve. RA Home will review the information before preparing a customized quotation.", "PROJECT INQUIRY")}<div class="pub-wrap pub-section quote-layout"><form id="quoteForm" class="quote-form" novalidate>
    <div class="pub-form-head"><h2>Contact details</h2><p>Provide a name and a preferred contact method.</p></div>
    <div class="pub-form-grid">
      ${field("customer", "Full name", '<input placeholder="Your name" autocomplete="name">', { required: true })}
      ${field("company", "Company / organization", '<input autocomplete="organization">')}
      ${field("contactMethod", "Preferred contact method", '<select><option value="">Select a contact method</option>' + contactOptions + '</select>', { required: true, full: true })}
      ${field("email", "Email", '<input type="email" placeholder="you@example.com" autocomplete="email">')}
      ${field("phone", "Mobile number", '<input type="tel" placeholder="0917 123 4567" autocomplete="tel">')}
      ${field("facebookContact", "Facebook profile URL / Messenger name", '<input autocomplete="off">', { full: true, hint: "If you prefer Messenger and enter a display name, also provide a valid email or mobile number." })}
      ${field("segment", "Customer type", '<select><option value="">Select customer type</option>' + customerOptions + '</select>', { required: true, full: true })}
    </div>
    <div class="pub-form-head second"><h2>Project requirements</h2><p>Include the details you currently have. Missing details can be discussed during consultation.</p></div>
    <div class="pub-form-grid">
      ${field("service", "Service or product", '<select><option value="">Select a service</option>' + serviceOptions + '</select>', { required: true, full: true })}
      ${field("furniture", "Furniture / space", '<input placeholder="e.g. 3-seater sofa">', { required: true })}
      ${field("dimensions", "Measurements", '<input placeholder="e.g. 210 × 90 × 85 cm">')}
      ${field("material", "Preferred material", '<input placeholder="e.g. linen, leather, fabric">')}
      ${field("location", "Location", '<input placeholder="City / province">')}
      ${field("description", "Project description", '<textarea rows="5" placeholder="Tell us about the condition, quantity, design or other requirements."></textarea>', { required: true, full: true })}
      ${field("photoNames", "Reference photos (optional)", '<input type="file" accept="image/*" multiple>', { full: true, hint: "Choose up to 8 photos. Only file names are saved." })}
    </div>
    <div class="quote-trap" hidden><label for="quote-website">Leave this field empty</label><input id="quote-website" name="website" autocomplete="off" tabindex="-1"></div>
    <div class="quote-consent">
      <label class="disclosure-check"><input id="quote-privacyConsent" type="checkbox" required name="privacyConsent" aria-describedby="quote-privacyConsent-error"><span>I understand this prototype saves my inquiry on this computer, and photo contents are never uploaded.<span class="required-mark" aria-hidden="true"> *</span></span></label>
      <span id="quote-privacyConsent-error" class="quote-field-error" hidden></span>
    </div>
    <div id="quoteError" role="alert" class="quote-error" aria-live="polite"></div>
    <button type="submit" class="pub-btn primary">Submit inquiry</button>
  </form><aside class="quote-aside"><div><h2>What happens next?</h2><ol><li>RA Home reviews your request and discusses the project requirements.</li><li>Share photos, measurements and preferred materials.</li><li>Receive a customized quotation for review.</li><li>Once approved, arrange your 50% down payment and project schedule.</li></ol><a class="pub-btn primary quote-facebook" href="${business.facebookUrl}" target="_blank" rel="noopener noreferrer">Message RA Home on Facebook</a><p class="form-note">Facebook messages stay on Facebook and do not create a local inquiry record.</p></div><div><h3>Estimated turnaround</h3><dl><div><dt>Dining chairs</dt><dd>3–5 days</dd></div><div><dt>Headboards</dt><dd>7–12 days</dd></div><div><dt>Sofas</dt><dd>7–14 days</dd></div><div><dt>Commercial</dt><dd>Custom timeline</dd></div></dl><p>Dates are guides, subject to project scope and availability.</p></div></aside></div>`;
}
