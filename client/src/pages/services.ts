import { renderServiceCards, renderImage } from "../components/cards.js";
import { renderPageHeading } from "../components/headings.js";
import { escapeHtml } from "../components/html.js";
import { services } from "../data/services.js";

export function renderServices(): string {
  return `${renderPageHeading("Our services", "From furniture repairs to customized upholstery for larger projects.")}<section class="pub-wrap pub-section listing-section"><div class="service-index service-index-featured">${renderServiceCards()}</div><div class="pub-cta"><div><h2>Tell us what you need.</h2><p>Prices, materials, measurements and timelines are discussed in a project-specific quotation.</p></div><button class="pub-btn primary" data-page="quote">Request a quotation</button></div></section>`;
}

export function renderServiceDetail(index: number): string {
  const item = services[index];
  if (!item) return renderServices();
  return `${renderPageHeading(item.title, item.description)}<div class="pub-wrap pub-section detail-public"><figure>${renderImage(item.image, item.image === "hero" ? "Illustrative interior" : "Brand fabric texture")}<figcaption>${item.image === "hero" ? "Illustrative image, not an actual client project" : "Illustrative fabric texture"}</figcaption></figure><div><h2>What we can help with</h2><ul class="pub-checklist">${item.items.map((entry) => `<li>${escapeHtml(entry)}</li>`).join("")}</ul><a class="back-link" href="#services" data-page="services">All services</a><button class="pub-btn primary" data-page="quote" data-service="${escapeHtml(item.title)}">Request a quote</button></div></div>`;
}
