import { renderComparison } from "../components/comparison.js";
import { escapeHtml } from "../components/html.js";
import { renderCta, renderPageHero } from "../components/sections.js";
import { galleryFilters, galleryProjects, type GalleryFilter } from "../data/gallery.js";

function countLabel(count: number): string {
  return count === 1 ? "1 project concept" : count + " project concepts";
}

function isShown(category: string, filter: GalleryFilter): boolean {
  return filter === "all" || category === filter;
}

export function renderProjects(filter: GalleryFilter): string {
  const buttons = galleryFilters.map(([value, label]) =>
    `<button type="button" class="${value === filter ? "active" : ""}" aria-pressed="${value === filter}" data-gallery="${value}">${label}</button>`,
  ).join("");
  const cards = galleryProjects.map(({ title, category, label, description }) =>
    `<article class="product-card gallery-card" data-sector="${category}"${isShown(category, filter) ? "" : " hidden"}>
      ${renderComparison("Compare placeholder images: " + title)}
      <div class="card-body">
        <p class="category">${escapeHtml(label)}</p>
        <h3>${escapeHtml(title)}</h3>
        <p>${escapeHtml(description)}</p>
      </div>
    </article>`,
  ).join("");
  const shown = galleryProjects.filter(({ category }) => isShown(category, filter)).length;

  return `${renderPageHero("Project Gallery", "Browse project examples for homes, hotels and businesses. Drag the slider on each photo area to compare before and after.", { banner: true })}
  <section class="pub-wrap pub-section">
    <p class="notice">The supplied gallery contains placeholder photography. These project descriptions are mockup examples, not verified completed projects.</p>
    <div class="filter-pills" role="group" aria-label="Filter projects">${buttons}</div>
    <p class="results-bar" id="projectCount" aria-live="polite">${countLabel(shown)}</p>
    <div class="card-grid cols-3">${cards}</div>
  </section>
  ${renderCta("Have a project in mind?", "Tell us about your project, materials and requirements.")}`;
}

export function applyProjectFilter(main: HTMLElement, filter: GalleryFilter): void {
  main.querySelectorAll<HTMLButtonElement>("[data-gallery]").forEach((button) => {
    const selected = button.dataset.gallery === filter;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  let count = 0;
  main.querySelectorAll<HTMLElement>("[data-sector]").forEach((card) => {
    const visible = isShown(card.dataset.sector ?? "", filter);
    card.classList.toggle("filter-enter", visible && card.hidden === true);
    card.hidden = !visible;
    if (visible) count++;
  });
  const status = main.querySelector("#projectCount");
  if (status) status.textContent = countLabel(count);
}
