import { catalogProducts } from "../data/catalog.js";
import { services } from "../data/services.js";
import { escapeHtml } from "./html.js";
import { renderCardPhoto } from "./card-photo.js";
import { icon } from "./icons.js";

export function renderServiceCards(heading: "h2" | "h3" = "h3"): string {
  return services.map((service, index) => `<article class="service-card">
    ${renderCardPhoto(service.photo)}
    <div class="card-body">
      <${heading} id="service-${index}">${escapeHtml(service.displayTitle)}</${heading}>
      <p>${escapeHtml(service.description)}</p>
      <a class="pub-btn outline" href="#services/${index}" data-page="services/${index}" aria-labelledby="service-details-${index} service-${index}" id="service-details-${index}">Explore service</a>
    </div>
  </article>`).join("");
}

export function renderCatalogCards(heading: "h2" | "h3" = "h3"): string {
  return catalogProducts.map((product, index) => `<article class="product-card" data-category="${escapeHtml(product.category)}">
    ${renderCardPhoto(product.photo)}
    <div class="card-body">
      <span class="card-category">${escapeHtml(product.category)}</span>
      <${heading} id="catalog-${index}">${escapeHtml(product.title)}</${heading}>
      <p>${escapeHtml(product.description)}</p>
      <a class="pub-btn tertiary" href="#catalog/${product.categoryIndex}" data-page="catalog/${product.categoryIndex}" aria-labelledby="catalog-details-${index} catalog-${index}" id="catalog-details-${index}">View product details ${icon("arrow")}</a>
    </div>
  </article>`).join("");
}

export function renderGuidebar(): string {
  return `<div class="guidebar">
    <div><h3>Not sure which material to choose?</h3><p>Tell us how the furniture is used and what feel, color or cushioning you prefer. We’ll discuss suitable upholstery and foam options when preparing your quote.</p></div>
    <a class="pub-btn outline" href="#contact" data-page="contact">Talk to us ${icon("arrow")}</a>
  </div>`;
}
