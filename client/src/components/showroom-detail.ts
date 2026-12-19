import { renderCardPhoto, type CardPhoto } from "./card-photo.js";
import { escapeHtml } from "./html.js";

interface ShowroomDetail {
  title: string;
  description: string;
  photo: CardPhoto;
  scope: string;
  items: readonly string[];
  actions: string;
}

export function renderShowroomDetail({ title, description, photo, scope, items, actions }: ShowroomDetail): string {
  return `<section class="pub-wrap pub-section showroom-detail">
    <div class="detail-lead">
      <h1 class="content-title">${escapeHtml(title)}</h1>
      <p class="detail-description">${escapeHtml(description)}</p>
    </div>
    ${renderCardPhoto(photo)}
    <div class="detail-scope">
      <h2>${escapeHtml(scope)}</h2>
      <ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      <div class="detail-actions">${actions}</div>
    </div>
  </section>`;
}
