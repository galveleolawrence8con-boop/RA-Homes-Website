import { business } from "../data/business.js";
import { icon } from "../components/icons.js";
import { renderEmailLink, renderFacebookLink } from "../components/contact-links.js";
import { renderWorkshopMap } from "../components/workshop-map.js";

export function renderContact(): string {
  return `<section class="pub-wrap pub-section contact-page">
    <h1 class="content-title">Contact RA Home</h1>
    <div class="contact-layout">
      <div class="contact-details">
        <section class="contact-panel facebook-contact">
          <div class="facebook-contact-title"><span class="channel-icon">${icon("messenger")}</span><h2>Facebook Messenger</h2></div>
          <p>Share a photo and tell us what you’d like done.</p>
          ${renderFacebookLink()}
        </section>
        ${renderEmailLink()}
        <section class="workshop-address">
          <h2>Visit our workshop</h2>
          <address>${business.address}</address>
          <p><strong>Workshop hours</strong><br>${business.workshopHours.join("<br>")}</p>
          <p>Serving ${business.serviceAreas}</p>
        </section>
      </div>
      ${renderWorkshopMap()}
    </div>
  </section>`;
}
