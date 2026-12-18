import { renderCatalogCards, renderServiceCards } from "../components/cards.js";
import { business } from "../data/business.js";

export function renderHome(): string {
  return `<section class="showroom-hero">
    <div class="hero-copy">
      <h1>Make every space<br><em>feel like home.</em></h1>
      <p>Upholstery, furniture restoration and custom textiles for homes and businesses.</p>
      <div class="hero-buttons">
        <button class="pub-btn primary" data-page="quote">Request a quote</button>
        <button class="pub-btn light-outline" data-page="services">Explore services</button>
      </div>
    </div>
    <figure class="hero-photo">
      <img src="/images/home/hero.webp" alt="Living room with an upholstered sofa and armchair" fetchpriority="high">
      <figcaption>Illustrative interior</figcaption>
    </figure>
  </section>
  <section class="pub-wrap pub-section">
    <div class="pub-section-title"><h2>Our services</h2></div>
    <div class="pub-grid four">${renderServiceCards()}</div>
  </section>
  <section class="pub-band"><div class="pub-wrap band-grid">
    <div><h2>Made for your space</h2><p>From our workshop in San Mateo, Rizal, we restore furniture and create made-to-order pieces.</p></div>
    <div><p>Share your measurements and material preferences so we can discuss the scope and prepare a quote.</p>
    <a class="pub-btn outline" href="${business.facebookUrl}" target="_blank" rel="noopener noreferrer">Message on Facebook</a></div>
  </div></section>
  <section class="pub-wrap pub-section">
    <div class="pub-section-title"><h2>Textiles</h2></div>
    <div class="pub-grid three">${renderCatalogCards()}</div>
  </section>`;
}
