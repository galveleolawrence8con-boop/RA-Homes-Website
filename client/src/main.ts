import "./styles/main.css";
import "./styles/motion.css";
import "./styles/editorial.css";
import { bindBackToTop, renderBackToTop } from "./components/back-to-top.js";
import { renderHeader } from "./components/header.js";
import { projectSectors } from "./data/business.js";
import { renderFooter } from "./components/footer.js";
import { createInquiryDialog } from "./components/inquiry-dialog.js";
import { observePageMotion } from "./features/motion.js";
import { renderAbout } from "./pages/about.js";
import { renderCatalog, renderCatalogDetail } from "./pages/catalog.js";
import { renderContact } from "./pages/contact.js";
import { renderFaq } from "./pages/faq.js";
import { renderHome } from "./pages/home.js";
import { applyProjectFilter, renderProjects } from "./pages/projects.js";
import { renderServiceDetail, renderServices } from "./pages/services.js";
import { navigateTo, startRouter, type PublicRoute } from "./router.js";

const rootElement = document.querySelector<HTMLElement>("#publicApp");
if (!rootElement) throw new Error("The RA Home page root element is missing.");
const root: HTMLElement = rootElement;
const refreshBackToTop = bindBackToTop(root);
const inquiry = createInquiryDialog(root);

let currentRoute: PublicRoute | undefined;
let galleryFilter = "All";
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
    case "quote":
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
    case "success":
      return renderContact();
    case "service-detail":
      return renderServiceDetail(route.index ?? -1);
    case "catalog-detail":
      return renderCatalogDetail(route.index ?? -1);
  }
}

function renderRoute(route: PublicRoute): void {
  const focusPage = currentRoute !== undefined;
  inquiry.close();
  const page = route.page === "quote" ? "home" : route.page === "success" ? "contact" : route.page;
  currentRoute = { ...route, page };
  if (page !== route.page) window.history.replaceState(null, "", "#" + page);
  root.innerHTML = `<a class="skip-link" href="#publicContent" data-skip>Skip to content</a>${renderHeader(page)}<main id="publicContent" tabindex="-1">${pageContent(route)}</main>${renderFooter()}${renderBackToTop()}`;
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
  if (route.page === "quote") {
    const trigger = root.querySelector<HTMLElement>(mobileNav.matches ? "#publicMenu" : ".nav-quote");
    inquiry.open(route.query, trigger);
  }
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

  const modifiedClick = event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
  const inquiryLink = event.target.closest<HTMLAnchorElement>("a[data-inquiry]");
  if (inquiryLink) {
    if (modifiedClick) return;
    event.preventDefault();
    const trigger = inquiryLink.classList.contains("mobile-quote")
      ? root.querySelector<HTMLElement>("#publicMenu")
      : inquiryLink;
    setMenuExpanded(false);
    inquiry.open(new URLSearchParams(inquiryLink.hash.split("?")[1]), trigger);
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
    if (modifiedClick) return;
    event.preventDefault();
  }
  const { projectSector } = pageButton.dataset;
  navigateTo(pageButton.dataset.page, projectSector ? { sector: projectSector } : {});
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  const menu = root.querySelector<HTMLButtonElement>('#publicMenu[aria-expanded="true"]');
  if (!menu) return;
  setMenuExpanded(false);
  menu.focus();
});

startRouter(renderRoute);
