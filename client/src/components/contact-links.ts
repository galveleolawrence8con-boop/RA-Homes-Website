import { business } from "../data/business.js";
import { escapeHtml } from "./html.js";
import { icon } from "./icons.js";

export function renderFacebookLink(): string {
  return `<a class="pub-btn primary" href="${business.facebookUrl}" target="_blank" rel="noopener noreferrer">${icon("facebook")} Message us on Facebook</a>`;
}

export function renderEmailLink(): string {
  const emailLabel = business.email.split("@").map(escapeHtml).join("<wbr>@");
  return `<a class="inquiry-email" href="mailto:${business.email}">
      <span class="channel-icon">${icon("mail")}</span>
      <span><strong>Email</strong><small>${emailLabel}</small></span>
      ${icon("arrow")}
    </a>`;
}
