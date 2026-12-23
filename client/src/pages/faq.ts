import { icon } from "../components/icons.js";
import { renderFacebookLink } from "../components/contact-links.js";
import { renderCta, renderPageHero } from "../components/sections.js";

const questions = [
  [
    "How do I request a quotation?",
    "Send a quote request with the service you need, a brief description and any measurements you have.",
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
  return `${renderPageHero("FAQs & Policies", "Find helpful information about project inquiries, timelines, materials and payment arrangements.", { crumb: "FAQs & Policies" })}
  <section class="pub-wrap pub-section">
    <div class="faq-layout">
      <div class="faq-list">${questions.map(([question, answer]) =>
        `<details><summary><span>${question}</span><span class="faq-toggle">${icon("plus")}</span></summary><p>${answer}</p></details>`,
      ).join("")}</div>
      <aside class="faq-contact"><h2 style="font-size:1.5rem">Have another question?</h2><p>Talk to us about your project and confirm the details that apply to your requirements.</p>${renderFacebookLink()}</aside>
    </div>
  </section>
  ${renderCta()}`;
}
