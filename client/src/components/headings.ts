import { escapeHtml } from "./html.js";

export function renderPageHeading(title: string): string {
  return `<h1 class="sr-only">${escapeHtml(title)}</h1>`;
}
