import { escapeHtml } from "../components/html.js";
import { renderFacebookLink } from "../components/contact-links.js";
import { icon } from "../components/icons.js";
import { renderCardPhoto } from "../components/card-photo.js";
import { projectSectors } from "../data/business.js";
import { services } from "../data/services.js";

export function renderProjects(filter: string): string {
  const filters = ["All", ...projectSectors.map(({ name }) => name)].map((sector) =>
    `<button class="${sector === filter ? "active" : ""}" aria-pressed="${sector === filter}" data-gallery="${escapeHtml(sector)}">${escapeHtml(sector)}</button>`,
  ).join("");
  const cards = projectSectors.map(({ name, description, serviceIndex, photo }) =>
    `<article class="project-type" data-sector="${escapeHtml(name)}"${filter !== "All" && filter !== name ? " hidden" : ""}>
      ${renderCardPhoto(photo)}
      <div class="image-card-copy">
        <div><h2>${escapeHtml(name)}</h2><p>${escapeHtml(description)}</p></div>
        <a class="pub-btn tertiary" href="#services/${serviceIndex}" data-page="services/${serviceIndex}">${escapeHtml(services[serviceIndex].displayTitle)} ${icon("arrow")}</a>
      </div>
    </article>`,
  ).join("");

  return `<section class="pub-wrap pub-section listing-section">
    <div class="pub-section-title editorial-title">
      <h1 class="content-title">Project types</h1>
      ${renderFacebookLink()}
    </div>
    <div class="filter-pills project-filters" role="group" aria-label="Filter project types">${filters}</div>
    <div class="project-types">${cards}</div>
    <p class="sr-only" id="projectFilterStatus" role="status"></p>
  </section>`;
}

export function applyProjectFilter(section: HTMLElement, filter: string): void {
  section.querySelectorAll<HTMLButtonElement>("[data-gallery]").forEach((button) => {
    const selected = button.dataset.gallery === filter;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  let count = 0;
  section.querySelectorAll<HTMLElement>("[data-sector]").forEach((card) => {
    const visible = filter === "All" || card.dataset.sector === filter;
    card.classList.toggle("filter-enter", visible && card.hidden === true);
    card.hidden = !visible;
    if (visible) count++;
  });
  const status = section.querySelector("#projectFilterStatus");
  if (status) status.textContent = count === 1 ? "1 project type shown" : count + " project types shown";
}
