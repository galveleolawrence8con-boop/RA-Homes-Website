import { renderServiceCards } from "../components/cards.js";
import { renderFacebookLink } from "../components/contact-links.js";
import { escapeHtml } from "../components/html.js";
import { icon } from "../components/icons.js";
import { renderCardPhoto } from "../components/card-photo.js";
import { services } from "../data/services.js";

export function renderServices(): string {
  return `<section class="pub-wrap pub-section listing-section">
    <div class="pub-section-title editorial-title"><h1 class="content-title">Upholstery and restoration services</h1>${renderFacebookLink()}</div>
    <div class="showroom-services">${renderServiceCards("h2")}</div>
  </section>`;
}

export function renderServiceDetail(index: number): string {
  const item = services[index];
  if (!item) return renderServices();
  const query = new URLSearchParams({ service: item.title });
  return `<section class="pub-wrap pub-section showroom-detail">
    <div class="detail-lead"><h1 class="content-title">${escapeHtml(item.displayTitle)}</h1><p>${escapeHtml(item.description)}</p>
      <p>${escapeHtml(item.quoteHint)}</p>
      <div class="detail-actions">
        ${renderFacebookLink()}
        <a class="pub-btn outline" href="#quote?${query}" data-page="quote" data-service="${escapeHtml(item.title)}">Request a quote ${icon("arrow")}</a>
        <a class="pub-btn tertiary" href="#services" data-page="services">All services</a>
      </div>
    </div>
    <div class="detail-scope">${renderCardPhoto(item.photo)}<h2>What we can help with</h2>
      <ul>${item.items.map((entry) => `<li>${escapeHtml(entry)}</li>`).join("")}</ul>
    </div>
  </section>`;
}
