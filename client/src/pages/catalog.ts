import { renderCatalogCards, renderImage } from "../components/cards.js";
import { escapeHtml } from "../components/html.js";
import { catalogCategories } from "../data/catalog.js";

export function renderCatalog(): string {
  return `<section class="pub-wrap pub-section listing-section"><div class="editorial-title pub-section-title"><h1 class="content-title">Explore textiles</h1></div><div class="catalog-index">${renderCatalogCards()}</div><div class="pub-cta"><div><h2>Tell us what you need.</h2><p>Prices, materials, measurements and timelines are discussed in a project-specific quotation.</p></div><button class="pub-btn primary" data-page="quote">Request a quotation</button></div></section>`;
}

export function renderCatalogDetail(index: number): string {
  const item = catalogCategories[index];
  if (!item) return renderCatalog();
  return `<div class="pub-wrap pub-section detail-public"><figure>${renderImage(item.image, item.image === "hero" ? "Illustrative interior" : "Brand fabric texture")}<figcaption>${item.image === "hero" ? "Illustrative image, not an actual client project" : "Illustrative fabric texture"}</figcaption></figure><div><h1 class="content-title">${escapeHtml(item.title)}</h1><p class="detail-intro">${escapeHtml(item.description)}</p><ul class="pub-checklist">${item.items.map((entry) => `<li>${escapeHtml(entry)}</li>`).join("")}</ul><a class="back-link" href="#catalog" data-page="catalog">All catalog categories</a><button class="pub-btn primary" data-page="quote" data-service="Textile products">Request a quote</button></div></div>`;
}
