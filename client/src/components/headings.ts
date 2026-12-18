import { escapeHtml } from "./html.js";

export function renderPageHeading(title: string, description = ""): string {
  return `<section class="pub-page-head"><div class="pub-wrap"><h1>${escapeHtml(title)}</h1>${description ? `<p>${escapeHtml(description)}</p>` : ""}</div></section>`;
}
