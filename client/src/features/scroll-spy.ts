export type SpyPage = "home" | "about";

/**
 * Home and About share one page. While the visitor scrolls, report which of the
 * two sections currently sits under the sticky header so the nav can follow.
 */
export function bindScrollSpy(root: HTMLElement, onChange: (page: SpyPage) => void): () => void {
  let frame = 0;

  function measure(): void {
    frame = 0;
    const about = root.querySelector<HTMLElement>("#about-section");
    if (!about) return;
    const header = root.querySelector<HTMLElement>(".pub-header");
    const line = (header?.offsetHeight ?? 80) + window.innerHeight * 0.25;
    const { top, bottom } = about.getBoundingClientRect();
    onChange(top <= line && bottom > line ? "about" : "home");
  }

  function schedule(): void {
    if (!frame) frame = requestAnimationFrame(measure);
  }

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  return schedule;
}
