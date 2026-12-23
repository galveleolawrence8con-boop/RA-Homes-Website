import "./styles/main.css";
import "./styles/motion.css";
import "./styles/editorial.css";
import { bindBackToTop, renderBackToTop } from "./components/back-to-top.js";
import { renderHeader } from "./components/header.js";
import { bindComparisons } from "./components/comparison.js";
import { galleryFilters, type GalleryFilter } from "./data/gallery.js";
import { renderFooter } from "./components/footer.js";
import { createInquiryDialog } from "./components/inquiry-dialog.js";
import { observePageMotion } from "./features/motion.js";
import { bindScrollSpy, type SpyPage } from "./features/scroll-spy.js";
import { applyCatalogFilter, applyTextileFilters, renderCatalog, renderCatalogDetail, toggleTextileCatalog } from "./pages/catalog.js";
import { renderFaq } from "./pages/faq.js";
import { beforeAfterExamples, renderHome } from "./pages/home.js";
import { applyProjectFilter, renderProjects } from "./pages/projects.js";
import { renderServiceDetail, renderServices } from "./pages/services.js";
import { navigateTo, startRouter, type PublicRoute } from "./router.js";

const rootElement = document.querySelector<HTMLElement>("#publicApp");
if (!rootElement) throw new Error("The RA Home page root element is missing.");
const root: HTMLElement = rootElement;
const refreshBackToTop = bindBackToTop(root);
bindComparisons(root);
const inquiry = createInquiryDialog(root);
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

let currentRoute: PublicRoute | undefined;
let galleryFilter: GalleryFilter = "all";
const isGalleryFilter = (value: string | null | undefined): value is GalleryFilter =>
  galleryFilters.some(([filter]) => filter === value);
const mobileNav = matchMedia("(max-width: 1100px)");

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
    case "about":
    case "contact":
    case "quote":
    case "success":
      return renderHome();
    case "services":
      return renderServices();
    case "catalog":
      return renderCatalog();
    case "projects":
      const sector = route.query.get("sector");
      galleryFilter = isGalleryFilter(sector) ? sector : "all";
      return renderProjects(galleryFilter);
    case "faq":
      return renderFaq();
    case "service-detail":
      return renderServiceDetail(route.index ?? -1);
    case "catalog-detail":
      return renderCatalogDetail(route.index ?? -1);
  }
}

const isHomePage = (page: string | undefined): boolean => page === "home" || page === "about" || page === "contact";

function setActiveNav(page: SpyPage): void {
  root.querySelectorAll<HTMLAnchorElement>("#publicNavLinks .nav-link").forEach((link) => {
    const selected = link.dataset.page === page;
    link.classList.toggle("selected", selected);
    if (selected) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

const sectionIds = { about: "#about-section", contact: "#contact-preview" } as const;

function scrollToSection(page: SpyPage, behavior: ScrollBehavior = reducedMotion.matches ? "instant" : "smooth"): void {
  if (page === "home") window.scrollTo({ top: 0, behavior });
  else root.querySelector(sectionIds[page])?.scrollIntoView({ behavior, block: "start" });
}

const refreshScrollSpy = bindScrollSpy(root, (section) => {
  if (!isHomePage(currentRoute?.page)) return;
  setActiveNav(section);
  // Everything below the hero, including Our Services, stays under About until the contact block.
  const page = section;
  if (currentRoute?.page === page) return;
  currentRoute = { ...currentRoute!, page };
  window.history.replaceState(null, "", "#" + page);
});

/** Switches the home before-and-after slider between the reference's examples. */
function showBeforeAfterExample(index: number): void {
  const example = beforeAfterExamples[index];
  const main = root.querySelector<HTMLElement>("main");
  if (!example || !main) return;
  main.querySelectorAll<HTMLButtonElement>("[data-example]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.example === String(index)));
  });
  const widget = main.querySelector<HTMLElement>(".before-after-layout [data-comparison]");
  widget?.classList.toggle("has-photo", Boolean(example.photo));
  if (example.photo) widget?.style.setProperty("--sample", `url('${example.photo}')`);
  else widget?.style.removeProperty("--sample");
  const text = (selector: string, value: string) => {
    const element = main.querySelector(selector);
    if (element) element.textContent = value;
  };
  text("#example-title", example.name);
  text("#example-copy", example.copy);
  text("#example-note", example.note);
}

function renderRoute(route: PublicRoute): void {
  // Home, About and Contact are one page: moving between them only scrolls.
  if (isHomePage(route.page) && isHomePage(currentRoute?.page) && root.querySelector("#about-section")) {
    inquiry.close();
    setMenuExpanded(false);
    currentRoute = { ...route };
    setActiveNav(route.page as SpyPage);
    scrollToSection(route.page as SpyPage);
    return;
  }
  const focusPage = currentRoute !== undefined;
  inquiry.close();
  const page = route.page === "quote" ? "home" : route.page === "success" ? "contact" : route.page;
  currentRoute = { ...route, page };
  if (page !== route.page) window.history.replaceState(null, "", "#" + page);
  root.innerHTML = `<a class="skip-link" href="#publicContent" data-skip>Skip to content</a>${renderHeader(page)}<main id="publicContent" tabindex="-1">${pageContent(route)}</main>${renderFooter()}${renderBackToTop()}`;
  refreshBackToTop();
  setMenuExpanded(false);
  if (page === "about" || page === "contact") scrollToSection(page, "instant");
  refreshScrollSpy();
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
    const trigger = mobileNav.matches ? root.querySelector<HTMLElement>("#publicMenu") : null;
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
    const trigger = inquiryLink;
    setMenuExpanded(false);
    inquiry.open(new URLSearchParams(inquiryLink.hash.split("?")[1]), trigger);
    return;
  }

  const galleryButton = event.target.closest<HTMLButtonElement>("[data-gallery]");
  if (galleryButton && currentRoute?.page === "projects") {
    const nextFilter = galleryButton.dataset.gallery;
    if (!isGalleryFilter(nextFilter) || nextFilter === galleryFilter) return;
    galleryFilter = nextFilter;
    const query = nextFilter === "all" ? "" : "?" + new URLSearchParams({ sector: nextFilter });
    window.history.replaceState(null, "", "#projects" + query);
    const main = root.querySelector<HTMLElement>("main");
    if (main) applyProjectFilter(main, galleryFilter);
    return;
  }

  const exampleButton = event.target.closest<HTMLButtonElement>("[data-example]");
  if (exampleButton) {
    showBeforeAfterExample(Number(exampleButton.dataset.example));
    return;
  }

  const textileToggle = event.target.closest<HTMLButtonElement>("[data-textile-toggle]");
  if (textileToggle) {
    const main = root.querySelector<HTMLElement>("main");
    if (main) toggleTextileCatalog(main, textileToggle);
    return;
  }

  const catalogButton = event.target.closest<HTMLButtonElement>("[data-catalog-filter]");
  if (catalogButton && currentRoute?.page === "catalog") {
    const main = root.querySelector<HTMLElement>("main");
    if (main) applyCatalogFilter(main, catalogButton.dataset.catalogFilter ?? "All");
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

document.addEventListener("input", (event) => {
  if (!(event.target instanceof Element) || !event.target.matches("[data-textile-filter]")) return;
  const main = root.querySelector<HTMLElement>("main");
  if (main) applyTextileFilters(main);
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  const menu = root.querySelector<HTMLButtonElement>('#publicMenu[aria-expanded="true"]');
  if (!menu) return;
  setMenuExpanded(false);
  menu.focus();
});

startRouter(renderRoute);
