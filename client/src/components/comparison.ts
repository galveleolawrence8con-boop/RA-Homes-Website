import { escapeHtml } from "./html.js";

/** Before/after slider from the design reference. Without a photo it shows the placeholder layers. */
export function renderComparison(label: string, photo?: string): string {
  return `<div class="comparison-widget${photo ? " has-photo" : ""}"${photo ? ` style="--sample:url('${escapeHtml(photo)}')"` : ""} data-comparison>
    <div class="after-layer"></div><div class="before-layer"></div>
    <span class="before-label">Before</span><span class="after-label">After</span>
    <span class="slider-line"></span>
    <input type="range" min="0" max="100" value="50" aria-label="${escapeHtml(label)}">
  </div>`;
}

/** Keeps every slider's divider in step with its range input. */
export function bindComparisons(root: HTMLElement): void {
  root.addEventListener("input", (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement) || input.type !== "range") return;
    input.closest<HTMLElement>("[data-comparison]")?.style.setProperty("--position", input.value + "%");
  });
}
