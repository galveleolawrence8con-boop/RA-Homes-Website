import { renderServiceCards } from "../components/cards.js";
import { renderInquiryLink } from "../components/inquiry-dialog.js";
import { renderShowroomDetail } from "../components/showroom-detail.js";
import { services } from "../data/services.js";

export function renderServices(): string {
  return `<section class="pub-wrap pub-section listing-section">
    <div class="pub-section-title editorial-title"><h1 class="content-title">Upholstery and restoration services</h1></div>
    <div class="showroom-services">${renderServiceCards("h2")}</div>
  </section>`;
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
  });
}
