import { business } from "../data/business.js";
import { renderPageHeading } from "../components/headings.js";

export function renderContact(): string {
  return `${renderPageHeading("Let’s discuss your project", "Start a consultation with RA Home using the project inquiry form or its established contact channels.", "CONTACT US")}<section class="pub-wrap pub-section detail-public"><div class="contact-panel"><h2>Workshop location</h2><p>${business.address}</p><p>Serving ${business.serviceAreas}</p><a class="pub-btn outline" href="${business.mapUrl}" target="_blank" rel="noopener noreferrer">View location on map</a></div><div><h2>Available channels</h2><p>Facebook / Messenger, Viber, WhatsApp, mobile calls, email, workshop consultations and referrals.</p><a class="pub-btn outline" href="${business.facebookUrl}" target="_blank" rel="noopener noreferrer">Message RA Home on Facebook</a><div class="form-note">Approved phone numbers, email addresses and social links beyond the supplied Facebook page were not included in the materials reviewed.</div><button class="pub-btn primary" data-page="quote">Request a quotation</button></div></section>`;
}
