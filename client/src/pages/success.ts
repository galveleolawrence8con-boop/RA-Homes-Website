import { icon } from "../components/icons.js";
import { escapeHtml } from "../components/html.js";

export function renderSuccess(reference: string): string {
  return `<section class="pub-wrap pub-success">
    <div class="success-icon">${icon("check")}</div>
    <h1>Inquiry received</h1><p>Keep your reference number for any follow-up about your project.</p>
    <div class="success-ref"><small>Reference number</small><b>${escapeHtml(reference)}</b></div>
    <button class="pub-btn secondary" data-page="home">Return home</button>
  </section>`;
}
