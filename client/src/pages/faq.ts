import { renderPageHeading } from "../components/headings.js";

const questions = [
  [
    "How do I request a quotation?",
    "Share your furniture or project details, preferred service, photos and measurements through the inquiry form. RA Home discusses your requirements and prepares a customized quotation.",
  ],
  [
    "How are prices determined?",
    "Projects are individually quoted according to furniture size, material choices and the complexity of the work. The website does not display fixed prices or offer checkout.",
  ],
  [
    "What are the payment terms?",
    "A 50% down payment is required upon project confirmation. The remaining 50% is payable upon completion or prior to delivery or installation. Payments are arranged directly with RA Home.",
  ],
  [
    "How long does upholstery take?",
    "The company’s guide is 3–5 days for dining chairs, 7–14 days for sofas, and 7–12 days for headboards. Commercial projects follow a customized timeline. Confirm availability and exact turnaround with RA Home.",
  ],
  [
    "Is there a warranty?",
    "RA Home offers a workmanship warranty for upholstery services covering workmanship-related issues under normal use. Exact duration and confirmation details should be discussed with the company.",
  ],
  [
    "What areas do you serve?",
    "Rizal Province, Metro Manila, and nearby Luzon areas. Large commercial projects may be served nationwide, depending on the project.",
  ],
] as const;

export function renderFaq(): string {
  return `${renderPageHeading("Frequently asked questions", "Learn about consultations, quotations, project timelines and payment arrangements.", "CUSTOMER INFORMATION")}<section class="pub-wrap pub-section faq-layout"><div class="faq-list">${questions.map(([question, answer]) => `<details><summary>${question}</summary><p>${answer}</p></details>`).join("")}</div><aside class="faq-side"><h2>Need something specific?</h2><p>Tell RA Home about the item, room or commercial project you have in mind.</p><button class="pub-btn primary" data-page="quote">Request a quote</button></aside></section>`;
}
