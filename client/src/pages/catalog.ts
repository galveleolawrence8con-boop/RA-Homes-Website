import { renderCatalogCards, renderGuidebar } from "../components/cards.js";
import { escapeHtml } from "../components/html.js";
import { renderInquiryLink } from "../components/inquiry-dialog.js";
import { renderCta, renderPageHero } from "../components/sections.js";
import { renderShowroomDetail } from "../components/showroom-detail.js";
import { catalogCategories, catalogProducts, textileSwatches } from "../data/catalog.js";

export function renderCatalog(): string {
  const filters = ["All products", ...catalogCategories.map(({ title }) => title)].map((name, index) =>
    `<button class="${index === 0 ? "active" : ""}" aria-pressed="${index === 0}" data-catalog-filter="${index === 0 ? "All" : escapeHtml(name)}">${escapeHtml(name)}</button>`,
  ).join("");
  return `${renderPageHero("Product Catalog", "Discover textiles and home accents for residential, hospitality and commercial spaces.", { crumb: "Product Catalog" })}
  <section class="pub-wrap pub-section">
    <div class="section-title"><h2>Explore our products</h2><p>Choose a category to find textiles and accessories suited to your space.</p></div>
    <div class="filter-pills" role="group" aria-label="Filter product categories">${filters}</div>
    <div class="results-bar"><span id="catalogCount" role="status">${catalogProducts.length} product examples</span><span>Custom sizing &amp; materials available upon inquiry</span></div>
    <div class="card-grid cols-3" id="catalogGrid">${renderCatalogCards("h2")}</div>
    <p class="fineprint">Illustrative product examples only. Confirm availability, materials and specifications with RA Home.</p>
    <p class="see-more-row"><button type="button" class="see-more" data-textile-toggle aria-expanded="false" aria-controls="textile-catalog">See more</button></p>
    ${renderGuidebar()}
  </section>
  ${renderTextileCatalog()}
  ${renderCta("Need a custom or bulk order?", "Share the preferred products, quantities and measurements for a personalized consultation.")}`;
}

const textileColors = [...new Set(textileSwatches.map(({ color }) => color))].sort();
const textileMaterials = [...new Set(textileSwatches.map(({ material }) => material))];

function renderTextileCatalog(): string {
  const options = (values: readonly string[]) => values.map((value) => `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`).join("");
  const swatches = textileSwatches.map((swatch, index) => `<article class="textile-card" data-textile-index="${index}" data-name="${escapeHtml(swatch.name)}" data-color="${escapeHtml(swatch.color)}" data-material="${escapeHtml(swatch.material)}">
      <img src="${escapeHtml(swatch.photo)}" alt="${escapeHtml(swatch.name)} ${escapeHtml(swatch.material)} textile swatch" width="560" height="550" loading="lazy" decoding="async">
      <div class="textile-body">
        <h3>${escapeHtml(swatch.name)}</h3>
        <p>${escapeHtml(swatch.material)}</p>
        ${renderInquiryLink("View details", { textile: swatch.name }, "primary")}
      </div>
    </article>`).join("");
  return `<section class="pub-wrap pub-section textile-catalog" id="textile-catalog" aria-labelledby="textile-heading" hidden>
    <div class="section-title"><h2 id="textile-heading">Textile Catalog</h2><p>Browse the supplied textile swatches and discuss suitable uses with RA Home.</p></div>
    <div class="textile-links">
      <a class="pub-btn outline" href="#catalog/1" data-page="catalog/1">Home textiles</a>
      <a class="pub-btn outline" href="#catalog/0" data-page="catalog/0">Hotel &amp; hospitality</a>
      <a class="pub-btn outline" href="#catalog/0" data-page="catalog/0">Custom bedding &amp; linens</a>
    </div>
    <div class="textile-filters">
      <label>Search by name<input type="search" id="textileSearch" placeholder="Search textiles" data-textile-filter></label>
      <label>Color<select id="textileColor" data-textile-filter><option value="">All colors</option>${options(textileColors)}</select></label>
      <label>Material<select id="textileMaterial" data-textile-filter><option value="">All materials</option>${options(textileMaterials)}</select></label>
      <label>Sort by<select id="textileSort" data-textile-filter><option value="default">Default</option><option value="az">Name A–Z</option><option value="za">Name Z–A</option></select></label>
    </div>
    <div class="results-bar"><span id="textileCount" role="status">${textileSwatches.length} textile samples</span></div>
    <div class="textile-grid" id="textileGrid">${swatches}</div>
    <p class="fineprint">Swatch names and materials follow the supplied design. Actual availability, colors and suitability should be confirmed.</p>
  </section>`;
}

/** Reveals or hides the Textile Catalog below the product catalog. */
export function toggleTextileCatalog(main: HTMLElement, button: HTMLButtonElement): void {
  const section = main.querySelector<HTMLElement>("#textile-catalog");
  if (!section) return;
  const expand = section.hidden;
  section.hidden = !expand;
  button.setAttribute("aria-expanded", String(expand));
  button.textContent = expand ? "See less" : "See more";
  if (expand) section.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
}

export function applyTextileFilters(main: HTMLElement): void {
  const value = (id: string) => main.querySelector<HTMLInputElement | HTMLSelectElement>("#" + id)?.value ?? "";
  const search = value("textileSearch").trim().toLowerCase();
  const color = value("textileColor");
  const material = value("textileMaterial");
  const sort = value("textileSort");
  const grid = main.querySelector<HTMLElement>("#textileGrid");
  if (!grid) return;
  const cards = [...grid.querySelectorAll<HTMLElement>(".textile-card")];
  cards.sort((a, b) => {
    if (sort === "az") return a.dataset.name!.localeCompare(b.dataset.name!);
    if (sort === "za") return b.dataset.name!.localeCompare(a.dataset.name!);
    return Number(a.dataset.textileIndex) - Number(b.dataset.textileIndex);
  });
  let count = 0;
  for (const card of cards) {
    const visible = (!search || card.dataset.name!.toLowerCase().includes(search))
      && (!color || card.dataset.color === color)
      && (!material || card.dataset.material === material);
    card.hidden = !visible;
    if (visible) count++;
    grid.append(card);
  }
  const status = main.querySelector("#textileCount");
  if (status) status.textContent = count === 1 ? "1 textile sample" : count + " textile samples";
}

export function applyCatalogFilter(main: HTMLElement, filter: string): void {
  main.querySelectorAll<HTMLButtonElement>("[data-catalog-filter]").forEach((button) => {
    const selected = button.dataset.catalogFilter === filter;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  let count = 0;
  main.querySelectorAll<HTMLElement>("[data-category]").forEach((card) => {
    const visible = filter === "All" || card.dataset.category === filter;
    card.classList.toggle("filter-enter", visible && card.hidden === true);
    card.hidden = !visible;
    if (visible) count++;
  });
  const status = main.querySelector("#catalogCount");
  if (status) status.textContent = count === 1 ? "1 product example" : count + " product examples";
}

export function renderCatalogDetail(index: number): string {
  const item = catalogCategories[index];
  if (!item) return renderCatalog();
  return renderShowroomDetail({
    title: item.title,
    description: item.description,
    photo: item.photo,
    scope: "Products",
    items: item.items,
    actions: `${renderInquiryLink("Inquire About This Item", { category: item.title }, "primary")}
      <a class="pub-btn tertiary" href="#catalog" data-page="catalog">All textiles</a>`,
  }) + renderCta("Need a custom or bulk order?", "Share the preferred products, quantities and measurements for a personalized consultation.");
}
