import { renderImage } from "../components/cards.js";
import { renderPageHeading } from "../components/headings.js";

export function renderAbout(): string {
  return `${renderPageHeading("About RA Home", "Professional furniture restoration, upholstery and customized textile solutions since 2016.")}
    <div class="pub-wrap pub-section detail-public about-story"><figure class="about-photo">${renderImage("hero", "Upholstered living room")}<figcaption>Illustrative interior</figcaption></figure><div class="story-copy"><h2>From San Mateo, Rizal</h2><p>RA Home began as Aileen’s Dry Goods and Upholstery in 2016 and incorporated in 2022. Today the team works with homeowners, hotels, restaurants and offices.</p><p>Founder Aileen Malenab leads the team, which includes a master upholsterer with over 15 years of experience.</p></div></div>
    <section class="pub-wrap pub-section no-top"><div class="values-index" aria-label="What guides our work"><article class="value-card"><h3>Mission</h3><p>Provide professional upholstery and restoration through skilled craftsmanship, honest workmanship and dependable service.</p></article><article class="value-card"><h3>Vision</h3><p>Become a trusted leader in premium upholstery and restoration for homes, hospitality and corporate spaces.</p></article><article class="value-card"><h3>Integrity</h3><p>Conduct every project with honesty, transparency, responsibility and attention to quality.</p></article></div></section>`;
}
