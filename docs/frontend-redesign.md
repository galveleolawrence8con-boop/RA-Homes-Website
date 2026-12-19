# Frontend redesign

## Design and implementation

The baseline used a framed photo hero, repeated page headers with breadcrumbs, similar service and catalog grids, and a contact page without the approved email. The redesign makes the supplied seating photo full width, gives services a featured image and service list, and uses larger textile swatches to distinguish the catalog. The Projects page pairs its category filter with a list of supported work. About, FAQs, Contact and Quotation each have a layout suited to their content.

Shared colors, spacing, type and focus styles live in `client/src/styles/main.css`. Page layouts and component variants live in `client/src/styles/editorial.css`. `client/src/styles/motion.css` continues to opt in to animation based on the visitor’s motion preference. Navigation and form controls use the existing TypeScript, Tailwind and Vite stack.

The editorial layouts drew on [Fredericia](https://www.fredericia.com/inspiration) and [De La Espada](https://delaespada.com/). The inquiry and navigation checks used [Baymard’s inline validation research](https://baymard.com/blog/inline-form-validation), [NN/G’s usability heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/) and [W3C’s focus visibility guidance](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html). The frontend design and motion performance skills guided implementation and visual review.

## Content and approvals

- The reference HTML remains the source for the business history, service and catalog definitions, workshop and service-area information, payment terms and turnaround guidance. The redesign brief supplies the approved business email.
- The homepage uses the supplied photo and retains the original logo. Other existing interiors and material textures retain their illustrative labels. The site retains the project type list until authorized photographs are available for a portfolio.
- The business telephone number still needs confirmation. The unclaimed directory listing does not establish which number RA Home wants published. See [launch requirements](launch-requirements.md) for the remaining photo, privacy and deployment approvals.

## Verification

- Captured before and after views of the eight main pages in desktop and mobile Chrome.
- Checked 187 page and viewport combinations from 320 to 2560 CSS pixels, including phone landscape and a 720 CSS pixel viewport to check reflow equivalent to 200% on a 1440 pixel window.
- Checked removal of breadcrumb markup, keyboard focus and Escape, active filters, FAQ disclosure, contact link destinations, the reduced-motion preference, and quote prefill and validation.
- Exercised the quotation interface against a simulated response to verify the loading and success states. Tested the actual API separately with synthetic records sent to isolated local instances. Availability, persistence, consent, validation, body limit, honeypot and rate limits passed.
- Strict TypeScript, the Vite build and Git whitespace checks passed.
