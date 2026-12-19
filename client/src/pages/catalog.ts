import { renderCatalogCards, renderMaterialStudy } from "../components/cards.js";
import { renderInquiryLink } from "../components/inquiry-dialog.js";
import { renderShowroomDetail } from "../components/showroom-detail.js";
import { catalogCategories } from "../data/catalog.js";

export function renderCatalog(): string {
  return `<section class="pub-wrap pub-section listing-section">
    <div class="editorial-title pub-section-title"><h1 class="content-title">Textile catalog</h1></div>
    <div class="textile-index">${renderCatalogCards("h2")}</div>
    ${renderMaterialStudy()}
  </section>`;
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
  });
}
