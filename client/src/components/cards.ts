import { catalogCategories } from "../data/catalog.js";
import { services } from "../data/services.js";
import { escapeHtml } from "./html.js";
import { icon } from "./icons.js";
import { renderCardPhoto } from "./card-photo.js";

export function renderServiceCards(heading: "h2" | "h3" = "h3"): string {
  return services.map((service, index) => `<article class="service-entry">
    <a href="#services/${index}" data-page="services/${index}" aria-labelledby="service-${index}">
      ${renderCardPhoto(service.photo)}
      <div class="image-card-copy"><div><${heading} id="service-${index}">${escapeHtml(service.displayTitle)}</${heading}>
        <p>${escapeHtml(service.description)}</p>
        <ul>${service.items.slice(0, 2).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </div><span class="card-arrow">${icon("arrow")}</span></div>
    </a>
  </article>`).join("");
}

export function renderCatalogCards(heading: "h2" | "h3" = "h3"): string {
  return catalogCategories.map((category, index) => `<article class="catalog-entry">
    <a href="#catalog/${index}" data-page="catalog/${index}" aria-labelledby="catalog-${index}">
      ${renderCardPhoto(category.photo)}
      <div class="image-card-copy"><div><${heading} id="catalog-${index}">${escapeHtml(category.title)}</${heading}>
        <p>${escapeHtml(category.items.slice(0, 3).join(" · "))}</p>
      </div><span class="card-arrow">${icon("arrow")}</span></div>
    </a>
  </article>`).join("");
}

export function renderMaterialStudy(): string {
  return `<section class="material-study" aria-labelledby="material-heading">
    <div class="material-copy"><h2 id="material-heading">Choose materials with your project in mind</h2>
      <p>Tell us how the furniture is used and what feel, color or cushioning you prefer. We’ll discuss suitable upholstery and foam options when preparing your quote.</p>
    </div>
    <figure>
      <div class="material-swatches">
        <img src="/images/services/fabric-charcoal.webp" alt="" loading="lazy">
        <img src="/images/catalog/fabric-ripples.webp" alt="" loading="lazy">
        <img src="/images/catalog/fabric-smooth.webp" alt="" loading="lazy">
      </div>
      <figcaption>Illustrative brand textures</figcaption>
    </figure>
  </section>`;
}
