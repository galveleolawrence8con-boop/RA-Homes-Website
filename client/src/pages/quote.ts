import { renderPageHeading } from "../components/headings.js";
import { escapeHtml } from "../components/html.js";
import { business } from "../data/business.js";
import { permittedContactMethods, permittedCustomerTypes, permittedServices } from "../../../shared/inquiry.js";

const contactLabels = {
  email: "Email",
  phone: "Mobile phone",
  facebook: "Facebook / Messenger",
} as const;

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
      <label>Full name <span>*</span><input name="customer" required maxlength="100" placeholder="Your name" autocomplete="name"></label>
      <label>Company / organization<input name="company" maxlength="120" placeholder="If applicable" autocomplete="organization"></label>
      <label>Email<input type="email" name="email" maxlength="254" placeholder="you@example.com" autocomplete="email"></label>
      <label>Mobile number<input name="phone" type="tel" maxlength="24" placeholder="09xx xxx xxxx" autocomplete="tel"></label>
      <label>Preferred contact method <span>*</span><select name="contactMethod" required><option value="">Select a contact method</option>${contactOptions}</select></label>
      <label>Facebook profile URL / Messenger name<input name="facebookContact" maxlength="160" placeholder="facebook.com/your-profile or display name" autocomplete="off"><small id="facebookContactHint">If you use a Messenger display name, add a valid email or mobile number too.</small></label>
      <label class="full">Customer type <span>*</span><select name="segment" required><option value="">Select customer type</option>${customerOptions}</select></label>
    </div>
    <div class="pub-form-head second"><h2>Project requirements</h2><p>Include the details you currently have. Missing details can be discussed during consultation.</p></div>
    <div class="pub-form-grid">
      <label class="full">Service or product <span>*</span><select name="service" required><option value="">Select a service</option>${serviceOptions}</select></label>
      <label>Furniture / space <span>*</span><input name="furniture" required maxlength="120" placeholder="e.g. 3-seater sofa"></label>
      <label>Measurements<input name="dimensions" maxlength="100" placeholder="e.g. 210 × 90 × 85 cm"></label>
      <label>Preferred material<input name="material" maxlength="120" placeholder="e.g. linen, leather, fabric"></label>
      <label>Location<input name="location" maxlength="120" placeholder="City / province"></label>
      <label class="full">Project description <span>*</span><textarea name="description" rows="5" required maxlength="2400" placeholder="Tell us about the condition, quantity, design or other requirements."></textarea></label>
      <label class="full upload-field">Reference photos (optional)<input type="file" name="photos" accept="image/*" multiple><small>Only selected file names are recorded. Photo files are not uploaded.</small></label>
    </div>
    <label class="disclosure-check"><input type="checkbox" required name="ack"> I understand this local prototype records my inquiry on this computer only. It is not sent to RA Home, and selected photo files are not uploaded.</label>
    <div id="quoteError" role="alert" class="quote-error" aria-live="polite"></div>
    <button type="submit" class="pub-btn primary">Submit inquiry</button>
  </form><aside class="quote-aside"><div><h2>What happens next?</h2><ol><li>RA Home reviews your request and discusses the project requirements.</li><li>Share photos, measurements and preferred materials.</li><li>Receive a customized quotation for review.</li><li>Once approved, arrange your 50% down payment and project schedule.</li></ol><a class="pub-btn light-outline" href="${business.facebookUrl}" target="_blank" rel="noopener noreferrer">Message RA Home on Facebook</a><p class="form-note">Facebook messages stay on Facebook and do not create a local inquiry record.</p></div><div><h3>Estimated turnaround</h3><dl><div><dt>Dining chairs</dt><dd>3–5 days</dd></div><div><dt>Headboards</dt><dd>7–12 days</dd></div><div><dt>Sofas</dt><dd>7–14 days</dd></div><div><dt>Commercial</dt><dd>Custom timeline</dd></div></dl><p>Dates are guides, subject to project scope and availability.</p></div></aside></div>`;
}
