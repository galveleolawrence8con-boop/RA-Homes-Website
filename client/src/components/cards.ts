import { catalogCategories, type CatalogCategory } from "../data/catalog.js";
import { services, type ServiceDefinition } from "../data/services.js";
import { escapeHtml } from "./html.js";
import { icon } from "./icons.js";

const imageSources = {
  hero: "/images/home/hero.webp",
  charcoal: "/images/services/fabric-charcoal.webp",
  ripples: "/images/catalog/fabric-ripples.webp",
  smooth: "/images/catalog/fabric-smooth.webp",
} as const;

export function renderImage(image: ServiceDefinition["image"] | CatalogCategory["image"], alt: string, className = ""): string {
  return `<img class="${className}" src="${imageSources[image]}" alt="${escapeHtml(alt)}" loading="lazy">`;
}

function renderCard(item: ServiceDefinition | CatalogCategory, index: number, type: "services" | "catalog"): string {
  const caption = item.image === "hero" ? "Illustrative interior" : "Illustrative fabric texture";
  const id = `${type}-card-${index}`;
  const kind = type === "services" ? "service" : "catalog";
  return `<article class="pub-card ${kind}-card">
    <a href="#${type}/${index}" data-page="${type}/${index}" aria-labelledby="${id}" class="card-link">
      <figure>${renderImage(item.image, "")}<figcaption>${caption}</figcaption></figure>
      <div class="card-content"><div>
        <h3 id="${id}">${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.description)}</p>
      </div><span class="card-arrow">${icon("arrow")}</span></div>
    </a>
  </article>`;
}

export function renderServiceCards(): string {
  return services.map((service, index) => renderCard(service, index, "services")).join("");
}

export function renderCatalogCards(): string {
  return catalogCategories.map((category, index) => renderCard(category, index, "catalog")).join("");
}

export { imageSources };
