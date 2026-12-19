import { icon } from "../components/icons.js";

export function renderAbout(): string {
  return `<section class="pub-wrap pub-section about-editorial">
    <div class="about-lead"><h1 class="content-title">The people behind RA Home</h1>
      <p>Founder Aileen Malenab leads our San Mateo workshop. Our team includes a master upholsterer with over 15 years of experience.</p>
      <p>We restore and make furniture for homes, hotels, restaurants and offices, from recovering a chair to planning upholstery for an entire space.</p>
    </div>
    <dl class="workshop-timeline">
      <div><dt>2016</dt><dd>Opened as Aileen’s Dry Goods and Upholstery.</dd></div>
      <div><dt>2022</dt><dd>Incorporated as RA Home Accent and Upholstery Inc.</dd></div>
    </dl>
  </section>
  <section class="craft-band"><div class="pub-wrap craft-inner">
    <div><h2>What goes into the work</h2><p>We look at the cover, cushioning and frame to determine what needs attention. The quotation sets out the proposed scope, from a foam replacement to reupholstery or frame reinforcement.</p><a class="pub-btn tertiary" href="#services" data-page="services">See our services ${icon("arrow")}</a></div>
    <div><h2>What guides us</h2><p>Our mission is to provide dependable upholstery and restoration through skilled workmanship. We aim to be a trusted partner by discussing the work openly and paying attention to the details.</p></div>
  </div></section>`;
}
