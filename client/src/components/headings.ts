import { escapeHtml } from "./html.js";

export function renderPageHeading(
  title: string,
  description = "",
  options: { image?: string } = {},
): string {
  return `<section class="pub-page-head${options.image ? " pub-page-head-media" : ""}">
    <div class="pub-wrap page-heading-inner">
      <div class="page-heading-copy">
        <h1>${escapeHtml(title)}</h1>
        ${description ? `<p>${escapeHtml(description)}</p>` : ""}
      </div>
      ${options.image ?? ""}
    </div>
  </section>`;
}
