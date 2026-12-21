import { renderCardPhoto } from "../components/card-photo.js";
import { renderInquiryLink } from "../components/inquiry-dialog.js";

/** About content lives on the home page, directly below the hero. */
export function renderAbout(): string {
  return `<div id="about-section" class="about-block" data-spy="about"><section class="pub-wrap pub-section about-editorial" aria-labelledby="about-heading">
    <div class="about-lead">
      <h2 class="content-title" id="about-heading">The people behind RA Home</h2>
      <p>We restore and make upholstered furniture in San Mateo, Rizal. Our work ranges from recovering a favorite chair to making seating for restaurants and fitting upholstered headboards for hotels.</p>
      <p>Founder Aileen Malenab leads the business and works closely with the workshop team. That team includes a master upholsterer with more than 15 years of industry experience.</p>
      <a class="pub-btn tertiary" href="#services" data-page="services">Explore our services</a>
    </div>
    ${renderCardPhoto({
      src: "/images/client/seating-arrangement.webp",
      alt: "Gray upholstered seating and cushioned timber benches around a glass table",
      caption: "Upholstered seating and cushioned timber benches",
    })}
  </section>
  <section class="pub-wrap about-history" aria-labelledby="history-heading">
    <h2 id="history-heading">How RA Home grew</h2>
    <dl class="workshop-timeline">
      <div><dt>2016</dt><dd>Opened as Aileen’s Dry Goods and Upholstery, serving homeowners.</dd></div>
      <div><dt>2022</dt><dd>Incorporated as RA Home Accent and Upholstery Inc.</dd></div>
      <div><dt>Today</dt><dd>Works with homeowners, hotels, restaurants and offices on upholstery, restoration and made-to-order pieces.</dd></div>
    </dl>
  </section>
  <section class="craft-band" aria-labelledby="craft-heading"><div class="pub-wrap craft-inner">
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
  <section class="pub-wrap pub-section about-values" aria-labelledby="values-heading">
    <div>
      <h2 id="values-heading">What guides our work</h2>
      <p>Our mission is to make upholstery and restoration dependable through skilled workmanship and clear communication. We aim to earn lasting trust with homes and businesses by being clear about the scope and paying attention to how each piece is finished.</p>
    </div>
    ${renderInquiryLink("Request a Quote", {}, "primary")}
  </section></div>`;
}
