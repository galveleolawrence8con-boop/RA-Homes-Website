import { business } from "../data/business.js";
import { icon } from "./icons.js";
import { renderInquiryLink } from "./inquiry-dialog.js";

const navigation = [
  ["home", "Home"],
  ["about", "About Us"],
  ["services", "Services"],
  ["catalog", "Catalog"],
  ["projects", "Project Gallery"],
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

  return `<header class="pub-header"><div class="pub-nav">
      <a class="pub-brand" href="#home" data-page="home" aria-label="RA Home homepage"><img src="${business.logoGoldUrl}" width="58" height="58" alt=""><span><b>${business.shortName}</b><small>${business.descriptor}</small></span></a>
      <button class="pub-btn pub-mobile icon-button" id="publicMenu" aria-label="Open navigation" aria-controls="publicNavLinks" aria-expanded="false"><span class="menu-open-icon">${icon("menu")}</span><span class="menu-close-icon">${icon("close")}</span></button>
      <nav class="pub-navlinks" id="publicNavLinks" aria-label="Main navigation">${links}${renderInquiryLink("Request a Quote", {}, "primary mobile-quote")}</nav>
      <div class="pub-nav-actions">${renderInquiryLink("Request a Quote", {}, "nav-quote")}</div>
    </div></header>`;
}
