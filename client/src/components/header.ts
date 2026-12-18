import { business } from "../data/business.js";
import { icon } from "./icons.js";

const navigation = [
  ["home", "Home"],
  ["about", "About us"],
  ["services", "Services"],
  ["catalog", "Catalog"],
  ["projects", "Project gallery"],
  ["faq", "FAQs"],
  ["contact", "Contact"],
] as const;

export function renderHeader(activePage: string): string {
  const selectedPage = activePage === "service-detail" ? "services" : activePage === "catalog-detail" ? "catalog" : activePage;
  const links = navigation
    .map(
      ([page, label]) =>
        `<button class="${selectedPage === page ? "selected" : ""}" data-page="${page}"${selectedPage === page ? ' aria-current="page"' : ""}>${label}</button>`,
    )
    .join("");

  return `<div class="pub-top"><div class="pub-wrap pub-top-inner"><span>${business.name.toUpperCase()}</span><span>San Mateo, Rizal · Residential &amp; commercial</span></div></div>
    <header class="pub-header"><div class="pub-wrap pub-nav">
      <button class="pub-brand" data-page="home" aria-label="RA Home homepage"><img src="${business.logoUrl}" alt="RA Home logo"><span><b>${business.shortName}</b><small>${business.descriptor}</small></span></button>
      <button class="pub-mobile" id="publicMenu" aria-label="Toggle customer navigation" aria-controls="publicNavLinks" aria-expanded="false">${icon("menu")}</button>
      <nav class="pub-navlinks" id="publicNavLinks" aria-label="Customer navigation">${links}<button class="mobile-quote" data-page="quote">Request a quote</button></nav>
      <div class="pub-nav-actions"><button class="pub-btn nav-quote" data-page="quote">Request a quote</button></div>
    </div></header>`;
}
