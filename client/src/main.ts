import "./styles/main.css";
import { renderHeader } from "./components/header.js";
import { renderFooter } from "./components/footer.js";
import { bindInquiryForm } from "./features/inquiry.js";
import { renderAbout } from "./pages/about.js";
import { renderCatalog, renderCatalogDetail } from "./pages/catalog.js";
import { renderContact } from "./pages/contact.js";
import { renderFaq } from "./pages/faq.js";
import { renderHome } from "./pages/home.js";
import { renderProjects } from "./pages/projects.js";
import { renderQuote } from "./pages/quote.js";
import { renderServiceDetail, renderServices } from "./pages/services.js";
import { renderSuccess } from "./pages/success.js";
import { navigateTo, startRouter, type PublicRoute } from "./router.js";

const rootElement = document.querySelector<HTMLElement>("#publicApp");
if (!rootElement) throw new Error("The RA Home page root element is missing.");
const root: HTMLElement = rootElement;

let currentRoute: PublicRoute | undefined;
let galleryFilter = "All";

function pageContent(route: PublicRoute): string {
  switch (route.page) {
    case "home":
      return renderHome();
    case "about":
      return renderAbout();
    case "services":
      return renderServices();
    case "catalog":
      return renderCatalog();
    case "projects":
      return renderProjects(galleryFilter);
    case "faq":
      return renderFaq();
    case "contact":
      return renderContact();
    case "quote":
      return renderQuote(route.query.get("service") ?? "");
    case "success":
      return renderSuccess(route.query.get("reference") ?? "", route.query.get("submittedAt") ?? "");
    case "service-detail":
      return renderServiceDetail(route.index ?? -1);
    case "catalog-detail":
      return renderCatalogDetail(route.index ?? -1);
  }
}

function renderRoute(route: PublicRoute): void {
  currentRoute = route;
  root.innerHTML = `${renderHeader(route.page)}<main id="publicContent">${pageContent(route)}</main>${renderFooter()}`;
  const inquiryForm = root.querySelector<HTMLFormElement>("#quoteForm");
  if (inquiryForm) bindInquiryForm(inquiryForm);
}

document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const menuButton = event.target.closest<HTMLButtonElement>("#publicMenu");
  if (menuButton) {
    const navigation = root.querySelector<HTMLElement>("#publicNavLinks");
    if (!navigation) return;
    const expanded = navigation.classList.toggle("expanded");
    menuButton.setAttribute("aria-expanded", String(expanded));
    return;
  }

  const galleryButton = event.target.closest<HTMLButtonElement>("[data-gallery]");
  if (galleryButton && currentRoute?.page === "projects") {
    galleryFilter = galleryButton.dataset.gallery ?? "All";
    renderRoute(currentRoute);
    return;
  }

  const pageButton = event.target.closest<HTMLButtonElement>("[data-page]");
  if (!pageButton?.dataset.page) return;
  const service = pageButton.dataset.service;
  navigateTo(pageButton.dataset.page, service ? { service } : {});
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  const menu = root.querySelector<HTMLButtonElement>('#publicMenu[aria-expanded="true"]');
  if (!menu) return;
  root.querySelector("#publicNavLinks")?.classList.remove("expanded");
  menu.setAttribute("aria-expanded", "false");
  menu.focus();
});

startRouter(renderRoute);
