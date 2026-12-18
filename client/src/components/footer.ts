import { business } from "../data/business.js";

const footerLinks = [
  ["about", "About us"],
  ["services", "Services"],
  ["catalog", "Catalog"],
  ["projects", "Project gallery"],
] as const;

export function renderFooter(): string {
  return `<footer class="public-footer"><div class="pub-wrap foot-grid">
    <div class="footer-brand"><img src="${business.logoUrl}" alt="RA Home logo"><div><h3>${business.shortName}</h3><p>Accent and Upholstery Inc.</p><small>Craftsmanship. Comfort. Integrity.</small></div></div>
    <div><h4>Explore</h4>${footerLinks.map(([page, label]) => `<button data-page="${page}">${label}</button>`).join("")}</div>
    <div><h4>Visit our workshop</h4><p>${business.address}</p><button class="footer-link" data-page="contact">Contact &amp; inquiry</button></div>
    <div><h4>Have a project in mind?</h4><button class="pub-btn footer-quote" data-page="quote">Request a quotation</button><p class="prototype-text">Local inquiry prototype. Requests are saved on this computer only.</p></div>
  </div><div class="pub-wrap footer-bottom"><span>RA Home Accent and Upholstery Inc.</span><span>Local development preview</span></div></footer>`;
}
