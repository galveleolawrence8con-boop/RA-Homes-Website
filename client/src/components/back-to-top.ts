import { icon } from "./icons.js";

export function renderBackToTop(): string {
  return `<button class="back-to-top" type="button" aria-label="Back to top" inert>${icon("up")}</button>`;
}

export function bindBackToTop(root: HTMLElement): () => void {
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let button: HTMLButtonElement | null = null;

  function updateVisibility(): void {
    if (button) button.inert = window.scrollY < 400;
  }

  window.addEventListener("scroll", updateVisibility, { passive: true });
  root.addEventListener("click", (event) => {
    if (!button || !(event.target instanceof Node) || !button.contains(event.target)) return;
    const heading = root.querySelector<HTMLElement>("main h1");
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
    window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "instant" : "smooth" });
  });

  return () => {
    button = root.querySelector<HTMLButtonElement>(".back-to-top");
    updateVisibility();
  };
}
