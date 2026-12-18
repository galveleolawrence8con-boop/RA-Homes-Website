import { icon } from "../components/icons.js";
import { renderPageHeading } from "../components/headings.js";
import { escapeHtml } from "../components/html.js";
import { projectSectorDescriptions, projectSectors } from "../data/business.js";

export function renderProjects(filter: string): string {
  const visibleSectors = projectSectors.filter((sector) => filter === "All" || filter === sector);
  const filters = ["All", ...projectSectors]
    .map((sector) => `<button class="${sector === filter ? "active" : ""}" data-gallery="${escapeHtml(sector)}">${escapeHtml(sector)}</button>`)
    .join("");
  const cards = visibleSectors
    .map(
      (sector) =>
        `<article class="pub-card"><div class="project-placeholder">${icon("box")}<span>Approved project photos pending</span></div><div class="pub-card-body"><h3>${escapeHtml(sector)}</h3><p>${escapeHtml(projectSectorDescriptions[sector])}</p><button class="pub-btn outline" data-page="quote">Discuss your project</button></div></article>`,
    )
    .join("");

  return `${renderPageHeading("Project gallery", "Explore the project categories RA Home serves. Actual completed-project photos must be supplied and approved before publication.", "PORTFOLIO")}<section class="pub-wrap pub-section"><div class="filter-pills">${filters}</div><div class="pub-grid three">${cards}</div></section>`;
}
