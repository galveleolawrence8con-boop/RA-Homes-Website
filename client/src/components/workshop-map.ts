import { business } from "../data/business.js";
import { icon } from "./icons.js";

export function renderWorkshopMap(): string {
  return `<section class="workshop-map" aria-label="Workshop location">
    <iframe src="${business.mapEmbedUrl}" title="RA Home workshop on Google Maps" width="600" height="450" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    <div class="workshop-map-actions">
      <a class="pub-btn outline" href="${business.directionsUrl}" target="_blank" rel="noopener noreferrer">Get Directions ${icon("external")}</a>
    </div>
  </section>`;
}
