import "./styles/main.css";
import "./styles/motion.css";
import "./styles/editorial.css";
import { bindBackToTop, renderBackToTop } from "./components/back-to-top.js";
import { renderHeader } from "./components/header.js";
import { projectSectors } from "./data/business.js";
import { renderFooter } from "./components/footer.js";
import { bindInquiryForm } from "./features/inquiry.js";
import { observePageMotion } from "./features/motion.js";
import { renderAbout } from "./pages/about.js";
import { renderCatalog, renderCatalogDetail } from "./pages/catalog.js";
import { renderContact } from "./pages/contact.js";
import { renderFaq } from "./pages/faq.js";
import { renderHome } from "./pages/home.js";
import { applyProjectFilter, renderProjects } from "./pages/projects.js";
import { renderQuote } from "./pages/quote.js";
import { renderServiceDetail, renderServices } from "./pages/services.js";
import { renderSuccess } from "./pages/success.js";
import { navigateTo, startRouter, type PublicRoute } from "./router.js";

const rootElement = document.querySelector<HTMLElement>("#publicApp");
if (!rootElement) throw new Error("The RA Home page root element is missing.");
const root: HTMLElement = rootElement;
const refreshBackToTop = bindBackToTop(root);

let currentRoute: PublicRoute | undefined;
let galleryFilter = "All";
let inquiryReference: string | undefined;
const mobileNav = matchMedia("(max-width: 900px)");

function setMenuExpanded(expanded: boolean): void {
  const button = root.querySelector("#publicMenu");
  const navigation = root.querySelector<HTMLElement>("#publicNavLinks");
  if (!button || !navigation) return;
  button.setAttribute("aria-expanded", String(expanded));
  button.setAttribute("aria-label", expanded ? "Close navigation" : "Open navigation");
  navigation.classList.toggle("expanded", expanded);
  navigation.inert = mobileNav.matches && !expanded;
}

mobileNav.addEventListener("change", () => {
  const moveFocus = mobileNav.matches && root.querySelector("#publicNavLinks")?.contains(document.activeElement);
  setMenuExpanded(false);
  if (moveFocus) root.querySelector<HTMLButtonElement>("#publicMenu")?.focus();
});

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
      galleryFilter = projectSectors.find(({ name }) => name === route.query.get("sector"))?.name ?? "All";
      return renderProjects(galleryFilter);
    case "faq":
      return renderFaq();
    case "contact":
      return renderContact();
    case "quote":
      return renderQuote(route.query.get("service") ?? "", route.query.get("category") ?? "");
    case "success":
      return inquiryReference ? renderSuccess(inquiryReference) : renderQuote();
    case "service-detail":
      return renderServiceDetail(route.index ?? -1);
    case "catalog-detail":
      return renderCatalogDetail(route.index ?? -1);
  }
}

function renderRoute(route: PublicRoute): void {
  const focusPage = currentRoute !== undefined;
  currentRoute = route;
  root.innerHTML = `<a class="skip-link" href="#publicContent" data-skip>Skip to content</a>${renderHeader(route.page)}<main id="publicContent" tabindex="-1">${pageContent(route)}</main>${renderFooter(["home", "about", "faq"].includes(route.page))}${renderBackToTop()}`;
  refreshBackToTop();
  setMenuExpanded(false);
  const main = root.querySelector<HTMLElement>("main");
  if (main) {
    observePageMotion(main);
    const heading = main.querySelector("h1");
    if (focusPage && heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  }
  const inquiryForm = root.querySelector<HTMLFormElement>("#quoteForm");
  if (inquiryForm) prepareInquiryForm(inquiryForm);
}

async function prepareInquiryForm(form: HTMLFormElement): Promise<void> {
  const status = root.querySelector<HTMLElement>("#quoteAvailability");
  try {
    const response = await fetch("/api/inquiries/availability", { signal: AbortSignal.timeout(5000) });
    const result = response.ok ? await response.json() : null;
    if (result?.available === true && form.isConnected) {
      bindInquiryForm(form, (reference) => {
        inquiryReference = reference;
        navigateTo("success");
      });
      form.hidden = false;
      status?.remove();
      return;
    }
  } catch {
    // The alternate contact channel is also available when the API cannot be reached.
  }
  if (status?.isConnected) status.textContent = "The quote form is unavailable. Please message us on Facebook or email us.";
}

document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  if (event.target.closest("[data-skip]")) {
    event.preventDefault();
    root.querySelector<HTMLElement>("main")?.focus();
    return;
  }
  const menuButton = event.target.closest<HTMLButtonElement>("#publicMenu");
  if (menuButton) {
    setMenuExpanded(menuButton.getAttribute("aria-expanded") !== "true");
    return;
  }

  const galleryButton = event.target.closest<HTMLButtonElement>("[data-gallery]");
  if (galleryButton && currentRoute?.page === "projects") {
    const nextFilter = galleryButton.dataset.gallery ?? "All";
    if (nextFilter === galleryFilter) return;
    galleryFilter = nextFilter;
    const query = nextFilter === "All" ? "" : "?" + new URLSearchParams({ sector: nextFilter });
    window.history.replaceState(null, "", "#projects" + query);
    const main = root.querySelector<HTMLElement>("main");
    if (main) applyProjectFilter(main, galleryFilter);
    return;
  }

  const pageButton = event.target.closest<HTMLElement>("[data-page]");
  if (!pageButton?.dataset.page) return;
  if (pageButton instanceof HTMLAnchorElement) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
  }
  const params: Record<string, string> = {};
  const { service, category, projectSector } = pageButton.dataset;
  if (service) params.service = service;
  if (category) params.category = category;
  if (projectSector) params.sector = projectSector;
  navigateTo(pageButton.dataset.page, params);
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  const menu = root.querySelector<HTMLButtonElement>('#publicMenu[aria-expanded="true"]');
  if (!menu) return;
  setMenuExpanded(false);
  menu.focus();
});

startRouter(renderRoute);
