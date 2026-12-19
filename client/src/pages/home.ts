import { renderCatalogCards, renderServiceCards } from "../components/cards.js";
import { business } from "../data/business.js";
import { icon } from "../components/icons.js";

export function renderHome(): string {
  return `<section class="showroom-hero" aria-labelledby="home-heading">
    <div class="hero-copy">
      <h1 id="home-heading">Upholstery.<br>Restoration.<br>Made to order.</h1>
      <p>Furniture and textiles for homes, hospitality and commercial spaces.</p>
      <div class="hero-buttons">
        <a class="pub-btn primary" href="#quote" data-page="quote">Request a quote ${icon("arrow")}</a>
        <a class="pub-btn light-outline" href="#services" data-page="services">Explore services ${icon("arrow")}</a>
      </div>
    </div>
    <div class="hero-photo">
      <img src="/images/home/ra-home-seating.jpg" width="1637" height="1091" alt="Cushioned timber seating and a glass coffee table framed by greenery" fetchpriority="high">
    </div>
  </section>
  <section class="pub-wrap pub-section home-services">
    <div class="pub-section-title editorial-title"><h2>Work we take on</h2></div>
    <div class="service-index service-index-featured">${renderServiceCards()}</div>
  </section>
  <section class="pub-band"><div class="pub-wrap band-grid">
    <div><h2>From our workshop<br>in San Mateo, Rizal.</h2><p>RA Home began as Aileen’s Dry Goods and Upholstery in 2016.</p></div>
    <div class="workshop-actions">
      <a href="#about" data-page="about">Our story ${icon("arrow")}</a>
      <a href="#projects" data-page="projects">Explore project types ${icon("arrow")}</a>
      <a href="${business.mapUrl}" target="_blank" rel="noopener noreferrer">Get directions ${icon("external")}</a>
    </div>
  </div></section>
  <section class="pub-wrap pub-section">
    <div class="pub-section-title editorial-title"><h2>Textiles</h2><a class="pub-btn tertiary" href="#catalog" data-page="catalog">View the catalog ${icon("arrow")}</a></div>
    <div class="catalog-index">${renderCatalogCards()}</div>
  </section>`;
}
