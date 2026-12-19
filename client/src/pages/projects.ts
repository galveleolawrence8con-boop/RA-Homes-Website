import { escapeHtml } from "../components/html.js";
import { renderFacebookLink } from "../components/contact-links.js";
import { icon } from "../components/icons.js";
import { projectSectors } from "../data/business.js";
import { services } from "../data/services.js";

export function renderProjects(filter: string): string {
  const filters = ["All", ...projectSectors.map(({ name }) => name)].map((sector) =>
    `<button class="${sector === filter ? "active" : ""}" aria-pressed="${sector === filter}" data-gallery="${escapeHtml(sector)}">${escapeHtml(sector)}</button>`,
  ).join("");
  const cards = projectSectors.map(({ name, description, serviceIndex }) =>
    `<article class="project-type" data-sector="${escapeHtml(name)}"${filter !== "All" && filter !== name ? " hidden" : ""}>
      <h2>${escapeHtml(name)}</h2><p>${escapeHtml(description)}</p>
      <a class="pub-btn tertiary" href="#services/${serviceIndex}" data-page="services/${serviceIndex}">${escapeHtml(services[serviceIndex].displayTitle)} ${icon("arrow")}</a>
    </article>`,
  ).join("");

  return `<section class="pub-wrap pub-section project-layout">
    <div class="project-selector">
      <h1 class="content-title">Project types</h1>
      <div class="filter-pills project-filters" role="group" aria-label="Filter project types">${filters}</div>
      ${renderFacebookLink()}
    </div>
    <div class="project-results">
      <div class="project-types">${cards}</div>
      <p class="sr-only" id="projectFilterStatus" role="status"></p>
    </div>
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
