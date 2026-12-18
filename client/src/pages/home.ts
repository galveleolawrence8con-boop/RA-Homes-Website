import { catalogCategories } from "../data/catalog.js";
import { renderCatalogCards, renderImage, renderServiceCards } from "../components/cards.js";
import { renderSectionHeadline } from "../components/headings.js";

export function renderHome(): string {
  return `<section class="showroom-hero"><div class="hero-copy"><div class="pub-kicker">EST. 2016 · SAN MATEO, RIZAL</div><h1>Make every space<br><em>feel like home.</em></h1><p>Professional upholstery, furniture restoration and made-to-order textile solutions for homes and commercial spaces.</p><div class="hero-buttons"><button class="pub-btn primary" data-page="quote">Request a quotation</button><button class="pub-btn light-outline" data-page="services">Explore our services</button></div><div class="hero-detail"><span>Residential</span><span>Hospitality</span><span>Commercial</span></div></div><figure class="hero-photo"><img src="/images/home/hero.webp" alt="Concept interior with upholstered sofa and armchair"><figcaption>Illustrative interior · not a completed RA Home project</figcaption></figure></section>
    <div class="pub-proof"><div class="pub-wrap proof-grid"><div><b>Since 2016</b><span>Upholstery and restoration</span></div><div><b>Made to order</b><span>Tailored to your requirements</span></div><div><b>Craftsmanship</b><span>Skilled and experienced team</span></div><div><b>Project-based quotations</b><span>Residential and commercial</span></div></div></div>
    <section class="pub-wrap pub-section">${renderSectionHeadline("Our services", "Choose the work you need, from restoring a favourite piece to furnishing a commercial space.")}<div class="pub-grid four">${renderServiceCards()}</div></section>
    <section class="pub-band"><div class="pub-wrap band-grid"><div><span class="pub-kicker">HOW IT WORKS</span><h2>From your idea to<br>the finished piece.</h2><p>Each project starts with a personal consultation, followed by a customized quotation.</p><button class="pub-btn primary" data-page="quote">Plan your project</button></div><div class="pub-steps">${[
      ["1", "Tell us what you need", "Share details, measurements and optional photos."],
      ["2", "Review your quotation", "Discuss materials, scope, price and timeline."],
      ["3", "Confirm your project", "Approve the quote and arrange the 50% down payment."],
      ["4", "Craftsmanship & delivery", "Production, quality checks and delivery or installation."],
    ].map(([number, title, description]) => `<div><span>${number}</span><div><b>${title}</b><p>${description}</p></div></div>`).join("")}</div></div></section>
    <section class="pub-wrap pub-section">${renderSectionHeadline("Textiles for homes and businesses", "Browse the product categories in our catalog.")}<div class="pub-grid three">${renderCatalogCards()}</div></section>`;
}
