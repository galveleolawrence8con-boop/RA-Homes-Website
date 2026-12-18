import { renderCatalogCards, renderServiceCards } from "../components/cards.js";
import { business } from "../data/business.js";
import { icon } from "../components/icons.js";

export function renderHome(): string {
  return `<section class="showroom-hero" aria-labelledby="home-heading">
    <div class="hero-copy">
      <h1 id="home-heading">Make every space<br><em>feel like home.</em></h1>
      <p>Upholstery, furniture restoration and custom textiles for homes and businesses.</p>
      <div class="hero-buttons">
        <a class="pub-btn primary" href="#quote" data-page="quote">Request a quote ${icon("arrow")}</a>
        <a class="pub-btn light-outline" href="#services" data-page="services">Explore services ${icon("arrow")}</a>
      </div>
    </div>
    <div class="hero-photo">
      <img src="/images/home/ra-home-seating.jpg" width="1637" height="1091" alt="Cushioned timber seating and a glass coffee table framed by greenery" fetchpriority="high">
    </div>
  </section>
  <nav class="home-index pub-wrap" aria-label="Explore RA Home">
    <a href="#services" data-page="services">Upholstery &amp; restoration ${icon("arrow")}</a>
    <a href="#catalog" data-page="catalog">Textile catalog ${icon("arrow")}</a>
    <a href="#projects" data-page="projects">Project types ${icon("arrow")}</a>
  </nav>
  <section class="pub-wrap pub-section">
    <div class="pub-section-title editorial-title"><h2>Our services</h2><a class="pub-btn tertiary" href="#services" data-page="services">View all services ${icon("arrow")}</a></div>
    <div class="service-index service-index-featured">${renderServiceCards()}</div>
  </section>
  <section class="pub-band"><div class="pub-wrap band-grid">
    <div><h2>Made for your space</h2><p>From our workshop in San Mateo, Rizal, we restore furniture and create made-to-order pieces.</p></div>
    <div><p>Share your measurements and material preferences so we can discuss the scope and prepare a quote.</p>
    <a class="pub-btn light-outline" href="${business.facebookUrl}" target="_blank" rel="noopener noreferrer">Message on Facebook ${icon("external")}</a></div>
  </div></section>
  <section class="pub-wrap pub-section">
    <div class="pub-section-title editorial-title"><h2>Textiles</h2><a class="pub-btn tertiary" href="#catalog" data-page="catalog">View the catalog ${icon("arrow")}</a></div>
    <div class="catalog-index">${renderCatalogCards()}</div>
  </section>`;
}
