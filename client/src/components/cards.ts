import { catalogCategories, type CatalogCategory } from "../data/catalog.js";
import { services, type ServiceDefinition } from "../data/services.js";
import { escapeHtml } from "./html.js";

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
  const caption = item.image === "hero" ? "Illustrative interior photograph" : "Brand fabric texture";
  const action = type === "services" ? "Explore service" : "View category";
  return `<article class="pub-card"><figure>${renderImage(item.image, caption)}<figcaption>${caption}</figcaption></figure><div class="pub-card-body"><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p><button class="pub-btn outline" data-page="${type}/${index}">${action}</button></div></article>`;
}

export function renderServiceCards(): string {
  return services.map((service, index) => renderCard(service, index, "services")).join("");
}

export function renderCatalogCards(): string {
  return catalogCategories.map((category, index) => renderCard(category, index, "catalog")).join("");
}

export { imageSources };
