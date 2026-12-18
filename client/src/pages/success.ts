import { icon } from "../components/icons.js";
import { escapeHtml } from "../components/html.js";

export function renderSuccess(reference: string, submittedAt: string): string {
  const timestamp = new Date(submittedAt);
  const formattedTimestamp = Number.isNaN(timestamp.getTime())
    ? ""
    : timestamp.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
  return `<section class="pub-wrap pub-success"><div class="success-icon">${icon("check")}</div><h1>Inquiry recorded.</h1><p>Your inquiry was saved to this computer.</p><div class="success-ref"><small>INQUIRY REFERENCE</small><b>${escapeHtml(reference)}</b></div>${formattedTimestamp ? `<p>Submitted ${escapeHtml(formattedTimestamp)}.</p>` : ""}<p>This is a local-only confirmation. No information was sent to RA Home.</p><div class="hero-buttons"><button class="pub-btn primary" data-page="home">Return to homepage</button><button class="pub-btn outline" data-page="quote">Submit another inquiry</button></div></section>`;
}
