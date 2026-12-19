import { renderCatalogCards, renderMaterialStudy } from "../components/cards.js";
import { renderFacebookLink } from "../components/contact-links.js";
import { escapeHtml } from "../components/html.js";
import { icon } from "../components/icons.js";
import { renderCardPhoto } from "../components/card-photo.js";
import { catalogCategories } from "../data/catalog.js";

export function renderCatalog(): string {
  return `<section class="pub-wrap pub-section listing-section">
    <div class="editorial-title pub-section-title"><h1 class="content-title">Textile catalog</h1>${renderFacebookLink()}</div>
    <div class="textile-index">${renderCatalogCards("h2")}</div>
    ${renderMaterialStudy()}
  </section>`;
}

export function renderCatalogDetail(index: number): string {
  const item = catalogCategories[index];
  if (!item) return renderCatalog();
  const service = "Textile products";
  const query = new URLSearchParams({ service, category: item.title });
  return `<section class="pub-wrap pub-section showroom-detail">
    <div class="detail-lead"><h1 class="content-title">${escapeHtml(item.title)}</h1><p>${escapeHtml(item.description)}</p>
      <p>Include the items, sizes and quantities you need in your inquiry.</p>
      <div class="detail-actions">
        ${renderFacebookLink()}
        <a class="pub-btn outline" href="#quote?${query}" data-page="quote" data-service="${service}" data-category="${escapeHtml(item.title)}">Request a textile quote ${icon("arrow")}</a>
        <a class="pub-btn tertiary" href="#catalog" data-page="catalog">All textiles</a>
      </div>
    </div>
    <div class="detail-scope">${renderCardPhoto(item.photo)}<h2>Products</h2>
      <ul>${item.items.map((entry) => `<li>${escapeHtml(entry)}</li>`).join("")}</ul>
    </div>
  </section>`;
}
