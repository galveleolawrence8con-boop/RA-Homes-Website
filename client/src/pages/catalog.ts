import { renderCatalogCards, renderImage } from "../components/cards.js";
import { renderPageHeading } from "../components/headings.js";
import { escapeHtml } from "../components/html.js";
import { catalogCategories } from "../data/catalog.js";

export function renderCatalog(): string {
  return `${renderPageHeading("Product catalog", "Explore RA Home’s home, hotel, corporate and commercial textile offerings.", "TEXTILE SOLUTIONS")}<section class="pub-wrap pub-section"><div class="pub-grid three">${renderCatalogCards()}</div><div class="pub-cta"><div><h2>Tell us what you need.</h2><p>Prices, materials, measurements and timelines are discussed in a project-specific quotation.</p></div><button class="pub-btn primary" data-page="quote">Request a quotation</button></div></section>`;
}

export function renderCatalogDetail(index: number): string {
  const item = catalogCategories[index];
  if (!item) return renderCatalog();
  return `${renderPageHeading(item.title, item.description, "PRODUCT CATALOG")}<div class="pub-wrap pub-section detail-public"><figure>${renderImage(item.image, item.image === "hero" ? "Illustrative interior" : "Brand fabric texture")}<figcaption>${item.image === "hero" ? "Illustrative image, not an actual client project" : "Brand fabric texture; not a verified stock item"}</figcaption></figure><div><h2>Available product categories</h2><ul class="pub-checklist">${item.items.map((entry) => `<li>${escapeHtml(entry)}</li>`).join("")}</ul><p>RA Home discusses your specific requirements before preparing a quotation. No fixed pricing or online purchase is offered in this mockup.</p><button class="pub-btn primary" data-page="quote" data-service="Textile products">Request this quotation</button><button class="pub-btn outline" data-page="catalog">Back to catalog</button></div></div>`;
}
