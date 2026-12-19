import { renderPageHeading } from "../components/headings.js";
import { escapeHtml } from "../components/html.js";
import { projectSectorDescriptions, projectSectors } from "../data/business.js";

export function renderProjects(filter: string): string {
  const filters = ["All", ...projectSectors].map((sector) =>
    `<button class="${sector === filter ? "active" : ""}" aria-pressed="${sector === filter}" data-gallery="${escapeHtml(sector)}">${escapeHtml(sector)}</button>`,
  ).join("");
  const cards = projectSectors.map((sector) =>
    `<article class="project-type" data-sector="${escapeHtml(sector)}"${filter !== "All" && filter !== sector ? " hidden" : ""}>
      <h2>${escapeHtml(sector)}</h2><p>${escapeHtml(projectSectorDescriptions[sector])}</p>
    </article>`,
  ).join("");

  return `${renderPageHeading("Projects", "Explore the kinds of spaces RA Home works on.")}<section class="pub-wrap pub-section project-layout">
    <div class="project-selector">
      <h2>Project types</h2>
      <div class="filter-pills project-filters" role="group" aria-label="Filter project types">${filters}</div>
    </div>
    <div class="project-results">
      <div class="project-types">${cards}</div>
      <p class="sr-only" id="projectFilterStatus" role="status"></p>
      <a class="pub-btn tertiary" href="#quote" data-page="quote">Discuss your project</a>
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
