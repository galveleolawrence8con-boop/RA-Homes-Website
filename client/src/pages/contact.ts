import { business } from "../data/business.js";
import { renderPageHeading } from "../components/headings.js";
import { icon } from "../components/icons.js";

export function renderContact(): string {
  return `${renderPageHeading("Contact")}<section class="pub-wrap pub-section contact-layout">
    <div class="contact-panel workshop-panel"><span class="panel-icon">${icon("pin")}</span><h2>Workshop</h2><address>${business.address}</address><p>Serving ${business.serviceAreas}</p>
      <a class="pub-btn outline" href="${business.mapUrl}" target="_blank" rel="noopener noreferrer">Get directions ${icon("external")}</a>
    </div>
    <div class="contact-panel inquiry-panel"><h2>Project inquiries</h2>
      <button class="pub-btn secondary" data-page="quote">Request a quote</button>
      <a class="pub-btn outline" href="${business.facebookUrl}" target="_blank" rel="noopener noreferrer">Message on Facebook</a>
    </div>
  </section>`;
}
