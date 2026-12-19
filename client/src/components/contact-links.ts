import { business } from "../data/business.js";
import { escapeHtml } from "./html.js";
import { icon } from "./icons.js";

export function renderContactLinks(): string {
  const emailLabel = business.email.split("@").map(escapeHtml).join("<wbr>@");
  return `<ul class="contact-links">
    <li><a href="mailto:${business.email}">
      <span class="channel-icon">${icon("mail")}</span>
      <span><strong>Email</strong><small>${emailLabel}</small></span>
      ${icon("arrow")}
    </a></li>
    <li><a href="${business.facebookUrl}" target="_blank" rel="noopener noreferrer">
      <span class="channel-icon">${icon("message")}</span>
      <span><strong>Facebook</strong><small>Message RA Home</small></span>
      ${icon("external")}
    </a></li>
  </ul>`;
}
