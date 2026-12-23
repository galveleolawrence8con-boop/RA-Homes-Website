import { business } from "../data/business.js";

const footerLinks = [
  ["services", "Services"],
  ["catalog", "Catalog"],
  ["projects", "Project Gallery"],
  ["faq", "FAQs"],
  ["contact", "Contact"],
] as const;

export function renderFooter(): string {
  return `<footer class="public-footer"><div class="pub-wrap footer-inner">
    <a class="footer-brand" href="#home" data-page="home" aria-label="RA Home homepage"><img src="${business.logoGoldUrl}" alt="" width="52" height="52"><span><strong>${business.shortName}</strong><small>${business.descriptor}</small></span></a>
    <nav class="footer-nav" aria-label="Footer navigation">${footerLinks.map(([page, label]) => `<a href="#${page}" data-page="${page}">${label}</a>`).join("")}<a href="${business.facebookUrl}" target="_blank" rel="noopener noreferrer">Message on Facebook</a></nav>
    <span>(c) ${business.name}</span>
  </div></footer>`;
}
