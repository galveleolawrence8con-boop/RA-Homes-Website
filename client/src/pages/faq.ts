import { icon } from "../components/icons.js";
import { renderPageHeading } from "../components/headings.js";

const questions = [
  [
    "How do I request a quotation?",
    "Share your project details and any measurements you have.",
  ],
  [
    "How are prices determined?",
    "Quotes depend on the furniture size, materials and scope of work.",
  ],
  [
    "What are the payment terms?",
    "A 50% deposit is due at confirmation. The balance is due on completion or before delivery or installation.",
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
  return `${renderPageHeading("Frequently asked questions")}<section class="pub-wrap pub-section faq-layout"><div class="faq-list">${questions.map(([question, answer]) => `<details><summary><span>${question}</span><span class="faq-toggle">${icon("plus")}</span></summary><p>${answer}</p></details>`).join("")}</div><aside class="faq-side"><h2>Have a project in mind?</h2><button class="pub-btn secondary" data-page="quote">Request a quote</button></aside></section>`;
}
