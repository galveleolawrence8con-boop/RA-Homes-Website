import { renderAbout } from "./about.js";
import { renderCatalogCards, renderServiceCards } from "../components/cards.js";
import { renderFacebookLink } from "../components/contact-links.js";
import { projectSectors } from "../data/business.js";
import { icon } from "../components/icons.js";
import { renderInquiryLink } from "../components/inquiry-dialog.js";

const processSteps = [
  ["Consultation", "Message us about the piece, space or textile order."],
  ["Assessment and quote", "Share measurements and photos so we can assess the work."],
  ["Confirmation", "Review the quotation and confirm arrangements."],
  ["Work begins", "We upholster, restore or fabricate to the agreed scope."],
  ["Completion", "Arrange delivery or installation where applicable."],
] as const;

export function renderHome(): string {
  return `<div id="home-section" data-spy="home"><section class="showroom-hero" aria-labelledby="home-heading">
    <div class="hero-copy">
      <h1 id="home-heading">Make every space<br><span>feel like home.</span></h1>
      <p>Upholstery, furniture restoration and made-to-order textiles for homes and businesses.</p>
      <div class="hero-buttons">
        ${renderFacebookLink()}
        <a class="pub-btn light-outline" href="#services" data-page="services">Explore services ${icon("arrow")}</a>
      </div>
    </div>
    <div class="hero-photo">
      <img src="/images/home/ra-home-seating.jpg" width="1637" height="1091" alt="Cushioned timber seating and a glass coffee table framed by greenery" fetchpriority="high">
    </div>
  </section>
  <div class="credibility-strip"><div class="pub-wrap credibility-inner">
    <span>Established in 2016</span><span>San Mateo, Rizal</span><a href="#about" data-page="about">Meet RA Home ${icon("arrow")}</a>
  </div></div></div>
  ${renderAbout()}
  <section class="pub-wrap pub-section home-services">
    <div class="pub-section-title editorial-title"><h2>Our services</h2></div>
    <div class="showroom-services">${renderServiceCards()}</div>
  </section>
  <section class="process-section" aria-labelledby="process-heading"><div class="pub-wrap process-inner">
    <div class="pub-section-title process-heading"><h2 id="process-heading">From inquiry to delivery</h2>
      ${renderInquiryLink("Request a Quote", {}, "tertiary")}
    </div>
    <ol class="process-steps">${processSteps.map(([title, description]) => `<li><div><h3>${title}</h3><p>${description}</p></div></li>`).join("")}</ol>
  </div></section>
  <section class="pub-wrap pub-section">
    <div class="pub-section-title editorial-title">
      <h2>Textiles for homes and businesses</h2>
      <a class="pub-btn tertiary" href="#catalog" data-page="catalog">Explore the catalog ${icon("arrow")}</a>
    </div>
    <div class="textile-index">${renderCatalogCards()}</div>
  </section>
  <section class="restoration-section"><div class="pub-wrap restoration-story">
    <div><h2>A second life for a worn sectional</h2><p>A peeling black sectional was reupholstered in a warm neutral, suede-like fabric.</p>
      <a class="pub-btn tertiary" href="#services/1" data-page="services/1">Explore restoration ${icon("arrow")}</a>
    </div>
    <dl><div><dt>Before</dt><dd>Worn and peeling black upholstery</dd></div><div><dt>After</dt><dd>Warm neutral upholstery with a soft finish</dd></div></dl>
  </div></section>
  <section class="pub-wrap pub-section">
    <div class="pub-section-title editorial-title"><h2>Spaces we work in</h2></div>
    <div class="market-index">${projectSectors.map(({ name, description }) => `<article><a href="#projects?${new URLSearchParams({ sector: name })}" data-page="projects" data-project-sector="${name}"><h3>${name}</h3>${icon("arrow")}</a><p>${description}</p></article>`).join("")}</div>
  </section>`;
}
