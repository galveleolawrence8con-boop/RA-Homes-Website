import { business } from "../data/business.js";
import { icon } from "./icons.js";

const navigation = [
  ["home", "Home"],
  ["about", "About us"],
  ["services", "Services"],
  ["catalog", "Catalog"],
  ["projects", "Projects"],
  ["faq", "FAQs"],
  ["contact", "Contact"],
] as const;

export function renderHeader(activePage: string): string {
  const selectedPage = activePage === "service-detail" ? "services" : activePage === "catalog-detail" ? "catalog" : activePage;
  const links = navigation
    .map(
      ([page, label]) =>
        `<a class="nav-link${selectedPage === page ? " selected" : ""}" href="#${page}" data-page="${page}"${selectedPage === page ? ' aria-current="page"' : ""}>${label}</a>`,
    )
    .join("");

  return `<header class="pub-header"><div class="pub-wrap pub-nav">
      <a class="pub-brand" href="#home" data-page="home" aria-label="RA Home homepage"><img src="${business.logoUrl}" width="52" height="52" alt=""><span><b>${business.shortName}</b><small>${business.descriptor}</small></span></a>
      <div class="pub-nav-actions"><a class="pub-btn nav-quote" href="#quote" data-page="quote"${activePage === "quote" ? ' aria-current="page"' : ""}>Request a quote ${icon("arrow")}</a></div>
      <button class="pub-btn pub-mobile icon-button" id="publicMenu" aria-label="Open navigation" aria-controls="publicNavLinks" aria-expanded="false"><span class="menu-open-icon">${icon("menu")}</span><span class="menu-close-icon">${icon("close")}</span></button>
      <nav class="pub-navlinks" id="publicNavLinks" aria-label="Main navigation">${links}<a class="pub-btn primary mobile-quote" href="#quote" data-page="quote">Request a quote ${icon("arrow")}</a></nav>
    </div></header>`;
}
