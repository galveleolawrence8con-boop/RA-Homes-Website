import { business } from "../data/business.js";
import { icon } from "../components/icons.js";
import { renderEmailLink, renderFacebookLink } from "../components/contact-links.js";

export function renderContact(): string {
  return `<section class="pub-wrap pub-section contact-layout">
    <div class="contact-panel channels-panel"><h1 class="content-title">Contact RA Home</h1>
      <div class="detail-actions">
        ${renderFacebookLink()}
        <a class="pub-btn outline" href="#quote" data-page="quote">Request a quote ${icon("arrow")}</a>
      </div>
      ${renderEmailLink()}
    </div>
    <div class="contact-panel workshop-panel"><span class="panel-icon">${icon("pin")}</span><h2>Visit our workshop</h2><address>${business.address}</address><p>Serving ${business.serviceAreas}</p>
      <a class="pub-btn light-outline" href="${business.mapUrl}" target="_blank" rel="noopener noreferrer">Get directions ${icon("external")}</a>
    </div>
  </section>`;
}
