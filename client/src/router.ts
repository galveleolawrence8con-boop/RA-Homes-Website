export type PublicPage =
  | "home"
  | "about"
  | "services"
  | "catalog"
  | "projects"
  | "faq"
  | "contact"
  | "quote"
  | "success"
  | "service-detail"
  | "catalog-detail";

export interface PublicRoute {
  page: PublicPage;
  index?: number;
  query: URLSearchParams;
}

const pageNames = new Set<PublicPage>([
  "home",
  "about",
  "services",
  "catalog",
  "projects",
  "faq",
  "contact",
  "quote",
  "success",
]);

function readRoute(): PublicRoute {
  const [path = "home", ...queryParts] = window.location.hash.slice(1).split("?");
  const query = new URLSearchParams(queryParts.join("?"));
  const detail = /^(services|catalog)\/(\d+)$/.exec(path);

  if (detail) {
    return {
      page: detail[1] === "services" ? "service-detail" : "catalog-detail",
      index: Number(detail[2]),
      query,
    };
  }

  return { page: pageNames.has(path as PublicPage) ? (path as PublicPage) : "home", query };
}

export function startRouter(render: (route: PublicRoute) => void): void {
  const update = () => render(readRoute());
  window.addEventListener("hashchange", update);
  window.addEventListener("ra-route-change", update);

  if (!window.location.hash) window.history.replaceState(null, "", "#home");
  update();
}

export function navigateTo(path: string, values: Record<string, string> = {}): void {
  if (!/^(home|about|services|catalog|projects|faq|contact|services\/\d+|catalog\/\d+)$/.test(path)) {
    return;
  }
  const query = new URLSearchParams(values);
  const hash = `#${path}${query.size ? `?${query.toString()}` : ""}`;
  window.history.pushState(null, "", hash);
  window.dispatchEvent(new Event("ra-route-change"));
  // Home, About and Contact share a page; renderRoute scrolls those itself.
  if (path !== "home" && path !== "about" && path !== "contact") window.scrollTo(0, 0);
}
