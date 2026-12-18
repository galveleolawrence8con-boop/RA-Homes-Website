import { escapeHtml } from "./html.js";

export function renderPageHeading(
  title: string,
  description = "",
  options: { parent?: "services" | "catalog"; image?: string } = {},
): string {
  const parent = options.parent;
  return `<section class="pub-page-head${options.image ? " pub-page-head-media" : ""}">
    <div class="pub-wrap page-heading-inner">
      <div class="page-heading-copy">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="#home" data-page="home">Home</a>
          ${parent ? `<a href="#${parent}" data-page="${parent}">${parent === "services" ? "Services" : "Catalog"}</a>` : ""}
          <span aria-current="page">${escapeHtml(title)}</span>
        </nav>
        <h1>${escapeHtml(title)}</h1>
        ${description ? `<p>${escapeHtml(description)}</p>` : ""}
      </div>
      ${options.image ?? ""}
    </div>
  </section>`;
}
