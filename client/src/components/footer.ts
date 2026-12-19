import { business } from "../data/business.js";
import { renderFacebookLink } from "./contact-links.js";
import { icon } from "./icons.js";

const footerLinks = [
  ["about", "About us"],
  ["services", "Services"],
  ["catalog", "Catalog"],
  ["projects", "Projects"],
] as const;

export function renderFooter(showInquiry = true): string {
  return `<footer class="public-footer"><div class="pub-wrap">
    ${showInquiry ? `<div class="footer-lead"><h2>Have a project in mind?</h2><div class="inquiry-actions">${renderFacebookLink()}<a class="pub-btn light-outline" href="#quote" data-page="quote">Request a quote ${icon("arrow")}</a></div></div>` : ""}
    <div class="foot-grid">
      <div class="footer-brand"><img src="${business.logoUrl}" alt="" width="56" height="56"><div><strong>${business.shortName}</strong><p>Accent and Upholstery Inc.</p></div></div>
      <nav class="footer-nav" aria-label="Footer navigation"><h3>Explore</h3>${footerLinks.map(([page, label]) => `<a href="#${page}" data-page="${page}">${label}</a>`).join("")}<a href="#faq" data-page="faq">FAQs</a></nav>
      <div><h3>Visit our workshop</h3><p>${business.address}</p><a class="footer-contact" href="mailto:${business.email}">${business.email}</a><a class="footer-contact" href="#contact" data-page="contact">Contact us ${icon("arrow")}</a></div>
    </div>
  </div></footer>`;
}
