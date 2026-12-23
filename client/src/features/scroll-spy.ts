export type SpyPage = "home" | "about" | "contact";

/**
 * The home page is one long page. Sections tagged with data-spy tell the nav
 * which item to highlight; untagged sections inherit the one above them.
 */
export function bindScrollSpy(root: HTMLElement, onChange: (page: SpyPage) => void): () => void {
  let frame = 0;

  function measure(): void {
    frame = 0;
    const sections = [...root.querySelectorAll<HTMLElement>("main [data-spy]")];
    if (!sections.length) return;
    const header = root.querySelector<HTMLElement>(".pub-header");
    const line = (header?.offsetHeight ?? 80) + window.innerHeight * 0.25;
    let current: SpyPage = "home";
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= line) current = section.dataset.spy as SpyPage;
    }
    onChange(current);
  }

  function schedule(): void {
    if (!frame) frame = requestAnimationFrame(measure);
  }

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  return schedule;
}
