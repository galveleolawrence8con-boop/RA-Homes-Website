import { renderFacebookLink } from "../components/contact-links.js";
import { renderCardPhoto } from "../components/card-photo.js";

const principles = [
  ["Mission", "Provide professional upholstery and restoration through skilled craftsmanship and dependable service."],
  ["Vision", "Become a trusted leader in premium upholstery and restoration for homes, hospitality and corporate spaces."],
  ["Integrity", "Conduct every project with honesty, transparency, responsibility and attention to detail."],
] as const;

/** About content lives on the home page, directly below the hero. */
export function renderAbout(): string {
  return `<div id="about-section" class="about-block" data-spy="about">
  <section class="about-intro on-navy" aria-labelledby="about-heading"><div class="pub-wrap about-intro-grid">
    <div>
      <span class="eyebrow">About us</span>
      <h2 id="about-heading">Craftsmanship, integrity<br>and comfort.</h2>
      <p>Professional furniture restoration, upholstery and customized textile solutions since 2016.</p>
      <div class="hero-buttons">
        ${renderFacebookLink()}
        <a class="pub-btn light-outline" href="#projects" data-page="projects">View our work</a>
      </div>
    </div>
    ${renderCardPhoto({
      src: "/images/client/seating-arrangement.webp",
      alt: "Gray upholstered seating and cushioned timber benches around a glass table",
      caption: "Upholstered seating and cushioned timber benches",
    })}
  </div></section>
  <section class="pub-wrap pub-section" aria-labelledby="story-heading">
    <div class="story-grid">
      <div>
        <h2 id="story-heading">Our Story</h2>
        <p>RA Home began as Aileen’s Dry Goods and Upholstery in 2016 and incorporated in 2022. The business has expanded from residential upholstery into solutions for hotels, restaurants, corporate spaces, condominiums and high-end homes.</p>
        <p>Founder Aileen Malenab maintains the company’s focus on reliability, quality and integrity. Skilled craftsmen carry out the work, including a master upholsterer with over 15 years of industry experience.</p>
      </div>
      <div class="mvi-grid">${principles.map(([title, text]) => `<article class="mvi-card"><h3>${title}</h3><p>${text}</p></article>`).join("")}</div>
    </div>
    <div class="about-history">
      <h3>How RA Home grew</h3>
      <dl class="workshop-timeline">
        <div><dt>2016</dt><dd>Opened as Aileen’s Dry Goods and Upholstery, serving homeowners.</dd></div>
        <div><dt>2022</dt><dd>Incorporated as RA Home Accent and Upholstery Inc.</dd></div>
        <div><dt>Today</dt><dd>Works with homeowners, hotels, restaurants and offices on upholstery, restoration and made-to-order pieces.</dd></div>
      </dl>
    </div>
  </section>
  <section class="warm pub-section" aria-labelledby="founder-heading"><div class="pub-wrap">
    <div class="section-title"><h2 id="founder-heading">Founder &amp; Craftsmen Team</h2></div>
    <article class="founder-card">
      <span class="avatar" aria-hidden="true"></span>
      <div>
        <span class="eyebrow">Founder</span>
        <h3>Aileen Malenab</h3>
        <p>Aileen leads RA Home and keeps every project focused on reliability, quality and integrity, from residential pieces to hotel and corporate spaces.</p>
      </div>
    </article>
  </div></section>
  <section class="pub-section" aria-labelledby="craft-heading"><div class="pub-wrap craft-inner">
    ${renderCardPhoto({
      src: "/images/client/bench-cushion.webp",
      alt: "Close-up of a cream seat cushion fitted against a timber bench",
      caption: "Seat cushion detail",
    })}
    <div>
      <h2 id="craft-heading">What we look at before we quote</h2>
      <p>We assess the parts that affect how a piece looks, feels and holds up in use. That helps us explain what the work will involve.</p>
      <dl class="craft-checks">
        <div><dt>Cover</dt><dd>We look at wear and discuss a material that suits the room and how often the piece is used.</dd></div>
        <div><dt>Cushioning</dt><dd>We check whether worn foam is affecting comfort or support.</dd></div>
        <div><dt>Frame</dt><dd>We look for loose or damaged parts and discuss repair or reinforcement where needed.</dd></div>
      </dl>
    </div>
  </div></section>
  </div>`;
}
