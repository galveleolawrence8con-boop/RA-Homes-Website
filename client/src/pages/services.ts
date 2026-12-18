import { renderServiceCards, renderImage } from "../components/cards.js";
import { renderPageHeading } from "../components/headings.js";
import { escapeHtml } from "../components/html.js";
import { services } from "../data/services.js";

export function renderServices(): string {
  return `${renderPageHeading("Our services", "From furniture repairs to customized upholstery for larger projects.", "CRAFTSMANSHIP & RESTORATION")}<section class="pub-wrap pub-section"><div class="pub-grid four">${renderServiceCards()}</div><div class="pub-cta"><div><h2>Tell us what you need.</h2><p>Prices, materials, measurements and timelines are discussed in a project-specific quotation.</p></div><button class="pub-btn primary" data-page="quote">Request a quotation</button></div></section>`;
}

export function renderServiceDetail(index: number): string {
  const item = services[index];
  if (!item) return renderServices();
  return `${renderPageHeading(item.title, item.description, "SERVICES")}<div class="pub-wrap pub-section detail-public"><figure>${renderImage(item.image, item.image === "hero" ? "Illustrative interior" : "Brand fabric texture")}<figcaption>${item.image === "hero" ? "Illustrative image, not an actual client project" : "Brand fabric texture; not a verified stock item"}</figcaption></figure><div><h2>What we can help with</h2><ul class="pub-checklist">${item.items.map((entry) => `<li>${escapeHtml(entry)}</li>`).join("")}</ul><p>RA Home discusses your specific requirements before preparing a quotation. No fixed pricing or online purchase is offered in this mockup.</p><button class="pub-btn primary" data-page="quote" data-service="${escapeHtml(item.title)}">Request this quotation</button><button class="pub-btn outline" data-page="services">Back to services</button></div></div>`;
}
