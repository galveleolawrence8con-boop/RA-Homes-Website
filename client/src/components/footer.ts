import { business } from "../data/business.js";
import { icon } from "./icons.js";

const footerLinks = [
  ["about", "About us"],
  ["services", "Services"],
  ["catalog", "Catalog"],
  ["projects", "Projects"],
] as const;

export function renderFooter(): string {
  return `<footer class="public-footer"><div class="pub-wrap">
    <div class="foot-grid">
      <div class="footer-brand"><img src="${business.logoUrl}" alt="" width="56" height="56"><div><strong>${business.shortName}</strong><p>Accent and Upholstery Inc.</p></div></div>
      <nav class="footer-nav" aria-label="Footer navigation"><h3>Explore</h3>${footerLinks.map(([page, label]) => `<a href="#${page}" data-page="${page}">${label}</a>`).join("")}<a href="#faq" data-page="faq">FAQs</a></nav>
      <div><h3>Visit our workshop</h3><p>${business.address}</p><a class="footer-contact" href="mailto:${business.email}">${business.email}</a><a class="footer-contact" href="#contact" data-page="contact">Contact us ${icon("arrow")}</a><a class="footer-contact" href="${business.facebookUrl}" target="_blank" rel="noopener noreferrer">${icon("facebook")} Visit Our Facebook Page</a></div>
    </div>
  </div></footer>`;
}
