import { renderPageHeading } from "../components/headings.js";
import { escapeHtml } from "../components/html.js";
import { projectSectorDescriptions, projectSectors } from "../data/business.js";

export function renderProjects(filter: string): string {
  const visibleSectors = projectSectors.filter((sector) => filter === "All" || filter === sector);
  const filters = ["All", ...projectSectors].map((sector) =>
    `<button class="${sector === filter ? "active" : ""}" aria-pressed="${sector === filter}" data-gallery="${escapeHtml(sector)}">${escapeHtml(sector)}</button>`,
  ).join("");
  const cards = visibleSectors.map((sector) =>
    `<article class="pub-card"><div class="pub-card-body"><h2>${escapeHtml(sector)}</h2><p>${escapeHtml(projectSectorDescriptions[sector])}</p></div></article>`,
  ).join("");

  return `${renderPageHeading("Projects")}<section class="pub-wrap pub-section">
    <div class="filter-pills" role="group" aria-label="Filter project types">${filters}</div>
    <div class="pub-grid three project-types">${cards}</div>
    <div class="pub-cta"><button class="pub-btn primary" data-page="quote">Discuss your project</button></div>
  </section>`;
}
