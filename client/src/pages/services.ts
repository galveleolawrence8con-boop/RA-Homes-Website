import { renderGuidebar, renderServiceCards } from "../components/cards.js";
import { renderInquiryLink } from "../components/inquiry-dialog.js";
import { icon } from "../components/icons.js";
import { renderCta, renderPageHero } from "../components/sections.js";
import { renderShowroomDetail } from "../components/showroom-detail.js";
import { catalogCategories } from "../data/catalog.js";
import { services } from "../data/services.js";

export function renderServices(): string {
  return `${renderPageHero("Our services", "Choose the work you need, from restoring a favourite piece to furnishing a commercial space.", { banner: true, eyebrow: "Craftsmanship & restoration" })}
  <section class="pub-wrap pub-section">
    <div class="card-grid cols-4">${renderServiceCards("h2")}</div>
    <div class="divider-top">
      <div class="section-top">
        <div class="section-title"><h2>Products &amp; textile solutions</h2><p>Explore our textile offerings and find the right materials for your project.</p></div>
        <a class="pub-btn outline" href="#catalog" data-page="catalog">View product catalog ${icon("arrow")}</a>
      </div>
      <div class="card-grid cols-3">${catalogCategories.map((category, index) => `<article class="category-card">
        <h3>${category.title}</h3><p>${category.description}</p>
        <a class="pub-btn tertiary" href="#catalog/${index}" data-page="catalog/${index}">Browse catalog ${icon("arrow")}</a>
      </article>`).join("")}</div>
    </div>
    ${renderGuidebar()}
  </section>
  ${renderCta()}`;
}

export function renderServiceDetail(index: number): string {
  const item = services[index];
  if (!item) return renderServices();
  return renderShowroomDetail({
    title: item.displayTitle,
    description: item.description,
    photo: item.detailPhoto ?? item.photo,
    scope: "What we can help with",
    items: item.items,
    actions: `${renderInquiryLink("Inquire About This Service", { service: item.title }, "primary")}
      <a class="pub-btn tertiary" href="#services" data-page="services">All services</a>`,
  }) + renderCta();
}
