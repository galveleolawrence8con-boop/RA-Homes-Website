import { escapeHtml } from "./html.js";

export function renderPageHeading(title: string, description: string, eyebrow = ""): string {
  return `<section class="pub-page-head"><div class="pub-wrap">${eyebrow ? `<div class="pub-kicker">${escapeHtml(eyebrow)}</div>` : ""}<h1>${escapeHtml(title)}</h1><p>${escapeHtml(description)}</p></div></section>`;
}

export function renderSectionHeadline(title: string, description = ""): string {
  return `<div class="pub-section-title"><div><h2>${escapeHtml(title)}</h2>${description ? `<p>${escapeHtml(description)}</p>` : ""}</div></div>`;
}
