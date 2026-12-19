import { escapeHtml } from "./html.js";

export interface CardPhoto {
  src: string;
  alt: string;
  caption: string;
}

export function renderCardPhoto({ src, alt, caption }: CardPhoto): string {
  return `<figure class="card-photo">
    <img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" width="720" height="480" loading="lazy" decoding="async">
    <figcaption>${escapeHtml(caption)}</figcaption>
  </figure>`;
}
