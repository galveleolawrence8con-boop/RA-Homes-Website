import { renderServiceCards } from "../components/cards.js";
import { renderComparison } from "../components/comparison.js";
import { renderFacebookLink } from "../components/contact-links.js";
import { business } from "../data/business.js";
import { icon } from "../components/icons.js";
import { renderAbout } from "./about.js";

const proof = [
  ["Est. 2016", "Trusted craft"],
  ["15+ years", "Craftsmanship"],
  ["3–14 days", "Typical turnaround"],
  ["Nationwide", "Project inquiries"],
] as const;

const reasons = [
  ["Value & quality", "Honest workmanship and quality materials, with pricing discussed openly.", "✓"],
  ["Skilled craftsmen", "A master upholsterer with 15+ years of experience leads a team of skilled craftsmen.", "♢"],
  ["Clear turnaround times", "Typical projects are completed in about 3–14 days, depending on scope and availability.", "◷"],
  ["Residential & commercial packages", "Solutions for homes, condominiums, hotels, restaurants and corporate spaces, including bulk orders.", "▤"],
] as const;

/** Examples for the home before-and-after slider, as named in the design reference. */
export const beforeAfterExamples = [
  { name: "Furniture caster", copy: "A close-up of the caster beneath the furniture frame.", photo: "/images/home/before-after-caster.webp", note: "The supplied Before and After photos are identical." },
  { name: "Sofa reupholstery", copy: "Approved comparison photographs are pending.", photo: undefined, note: "Placeholder comparison only." },
  { name: "Headboard makeover", copy: "Approved comparison photographs are pending.", photo: undefined, note: "Placeholder comparison only." },
  { name: "Dining chair refresh", copy: "Approved comparison photographs are pending.", photo: undefined, note: "Placeholder comparison only." },
] as const;

const turnaround = [
  ["Dining chairs", "3–5 days"],
  ["Headboards", "7–12 days"],
  ["Sofas", "7–14 days"],
  ["Commercial", "Custom timeline"],
] as const;

const packages = [
  ["Residential", "Sofas, headboards, chairs and home textiles for houses and condominiums."],
  ["Commercial", "Office seating, restoration and custom bulk fabrication for businesses."],
  ["Hospitality", "Upholstery, bedding and linens for hotels and food-service venues."],
] as const;

export function renderHome(): string {
  return `<div id="home-section" data-spy="home">
  <section class="showroom-hero" aria-labelledby="home-heading">
    <div class="hero-photo">
      <img src="/images/home/ra-home-seating.jpg" width="1637" height="1091" alt="Cushioned timber seating and a glass coffee table framed by greenery" fetchpriority="high">
    </div>
    <div class="pub-wrap hero-copy">
      <div>
        <h1 id="home-heading">Premium upholstery,<br>crafted with integrity.</h1>
        <p>Upholstery and furniture restoration for hotels, restaurants, corporate spaces and homes, built to last.</p>
      </div>
      <div class="hero-buttons">
        <a class="pub-btn light-outline" href="#projects" data-page="projects">View projects</a>
        <a class="pub-btn primary" href="${business.facebookUrl}" target="_blank" rel="noopener noreferrer">Message on Facebook</a>
      </div>
    </div>
  </section>
  <div class="proof"><div class="pub-wrap proof-grid">${proof.map(([value, label]) => `<div><strong>${value}</strong><span>${label}</span></div>`).join("")}</div></div>
  </div>
  ${renderAbout()}
  <section id="services-section" class="home-services" aria-labelledby="services-heading">
    <div class="band on-navy"><div class="pub-wrap">
      <span class="eyebrow">Craftsmanship &amp; restoration</span>
      <h2 id="services-heading">Our services</h2>
      <p>Choose the work you need, from restoring a favourite piece to furnishing a commercial space.</p>
    </div></div>
    <div class="pub-wrap pub-section">
      <div class="card-grid cols-4">${renderServiceCards()}</div>
      <p style="margin-top:1.5rem"><a class="pub-btn outline" href="#services" data-page="services">View all products &amp; services</a></p>
    </div>
  </section>
  <section class="warm pub-section" aria-labelledby="before-after-heading"><div class="pub-wrap">
    <div class="section-title"><h2 id="before-after-heading">Before &amp; after highlight</h2><p>Drag the slider to compare the piece before and after.</p></div>
    <div class="before-after-layout">
      <div>
        ${renderComparison("Before and after comparison", beforeAfterExamples[0].photo)}
        <p class="fineprint" id="example-note">${beforeAfterExamples[0].note}</p>
      </div>
      <div>
        <div class="mini-tabs" role="group" aria-label="Comparison examples">${beforeAfterExamples.map(({ name }, index) => `<button type="button" data-example="${index}" aria-pressed="${index === 0}">${name}</button>`).join("")}</div>
        <h3 id="example-title">${beforeAfterExamples[0].name}</h3>
        <p id="example-copy">${beforeAfterExamples[0].copy}</p>
        <div class="hero-buttons">
          ${renderFacebookLink()}
          <a class="pub-btn outline" href="#projects" data-page="projects">View project gallery</a>
        </div>
      </div>
    </div>
  </div></section>
  <section aria-labelledby="why-heading">
    <div class="band on-navy"><div class="pub-wrap">
      <span class="eyebrow">Why choose us</span>
      <h2 id="why-heading">Why choose RA Home</h2>
      <p>Quality workmanship, experienced craftsmen and dependable service for residential and commercial projects.</p>
    </div></div>
    <div class="warm pub-section"><div class="pub-wrap card-grid cols-4">${reasons.map(([title, text, mark]) => `<article class="reason-card"><span class="reason-icon" aria-hidden="true">${mark}</span><h3>${title}</h3><p>${text}</p></article>`).join("")}</div></div>
  </section>
  <section class="time-section pub-section" aria-labelledby="time-heading"><div class="pub-wrap time-layout">
    <div><h2 id="time-heading">Turnaround you can plan around</h2><p style="margin-top:.7rem">These are typical ranges. Confirm your schedule during consultation.</p></div>
    <dl class="time-grid">${turnaround.map(([name, time]) => `<div><dt>${name}</dt><dd>${time}</dd></div>`).join("")}</dl>
  </div></section>
  <section class="pub-wrap pub-section" aria-labelledby="packages-heading">
    <div class="section-title"><h2 id="packages-heading">Packages for every project</h2><p>Choose the arrangement that fits your space.</p></div>
    <div class="card-grid cols-3">${packages.map(([title, text]) => `<article class="pkg-card"><h3>${title}</h3><p>${text}</p></article>`).join("")}</div>
  </section>
  <section class="warm pub-section" id="contact-preview" data-spy="contact" aria-labelledby="contact-heading"><div class="pub-wrap contact-home">
    <div class="workshop-address">
      <h2 id="contact-heading">Contact us</h2>
      <p>Get in touch with the RA Home workshop.</p>
      <h3 style="margin-top:1.5rem">Visit the workshop</h3>
      <address>${business.address}</address>
      <p><strong>Business hours</strong><br>${business.workshopHours.join("<br>")}</p>
      <div class="link-stack">
        <a href="${business.facebookUrl}" target="_blank" rel="noopener noreferrer">Facebook / Messenger ${icon("external")}</a>
        <a href="${business.directionsUrl}" target="_blank" rel="noopener noreferrer">View workshop location ${icon("external")}</a>
      </div>
    </div>
    <aside class="contact-aside"><h3>Tell us about your project</h3>
      <p>Whether you’re refreshing a chair or furnishing a commercial space, start with your requirements.</p>
      ${renderFacebookLink()}
    </aside>
  </div></section>`;
}
