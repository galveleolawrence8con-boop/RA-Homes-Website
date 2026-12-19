import { business } from "../data/business.js";
import { renderPageHeading } from "../components/headings.js";
import { icon } from "../components/icons.js";
import { renderContactLinks } from "../components/contact-links.js";

export function renderContact(): string {
  return `${renderPageHeading("Contact RA Home")}<section class="pub-wrap pub-section contact-layout" aria-label="Contact and workshop information">
    <div class="contact-panel channels-panel"><h2>Project inquiries</h2>
      ${renderContactLinks()}
      <a class="pub-btn secondary" href="#quote" data-page="quote">Request a quote ${icon("arrow")}</a>
    </div>
    <div class="contact-panel workshop-panel"><span class="panel-icon">${icon("pin")}</span><h2>Visit our workshop</h2><address>${business.address}</address><p>Serving ${business.serviceAreas}</p>
      <a class="pub-btn light-outline" href="${business.mapUrl}" target="_blank" rel="noopener noreferrer">Get directions ${icon("external")}</a>
    </div>
  </section>`;
}
