import { renderFacebookLink } from "./contact-links.js";
import { escapeHtml } from "./html.js";

interface PageHeroOptions {
  /** Breadcrumb label; pages with a crumb use the regular Playfair title. */
  crumb?: string;
  /** Bold banner style used by Services and Project Gallery in the reference. */
  banner?: boolean;
  eyebrow?: string;
}

export function renderPageHero(title: string, text: string, { crumb, banner, eyebrow }: PageHeroOptions = {}): string {
  return `<section class="page-hero${banner ? " banner" : ""} on-navy"><div class="pub-wrap">
    ${crumb ? `<div class="crumb"><a href="#home" data-page="home">Home</a> / ${escapeHtml(crumb)}</div>` : ""}
    ${eyebrow ? `<span class="eyebrow">${escapeHtml(eyebrow)}</span>` : ""}
    <h1>${escapeHtml(title)}</h1>
    <p>${escapeHtml(text)}</p>
    ${banner ? "" : '<div class="gold-rule"></div>'}
  </div></section>`;
}

export function renderCta(title = "Have a project in mind?", text = "Send us a message on Facebook to discuss your project, materials and requirements."): string {
  return `<section class="cta on-navy"><div class="pub-wrap cta-inner">
    <div><div class="gold-rule"></div><h2>${escapeHtml(title)}</h2><p>${escapeHtml(text)}</p></div>
    ${renderFacebookLink()}
  </div></section>`;
}
