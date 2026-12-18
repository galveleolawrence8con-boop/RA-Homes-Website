import { business } from "../data/business.js";
import { renderPageHeading } from "../components/headings.js";

export function renderContact(): string {
  return `${renderPageHeading("Contact")}<section class="pub-wrap pub-section detail-public">
    <div class="contact-panel"><h2>Workshop</h2><p>${business.address}</p><p>Serving ${business.serviceAreas}</p>
      <a class="pub-btn outline" href="${business.mapUrl}" target="_blank" rel="noopener noreferrer">Get directions</a>
    </div>
    <div><h2>Project inquiries</h2>
      <button class="pub-btn primary" data-page="quote">Request a quote</button>
      <a class="pub-btn outline" href="${business.facebookUrl}" target="_blank" rel="noopener noreferrer">Message on Facebook</a>
    </div>
  </section>`;
}
