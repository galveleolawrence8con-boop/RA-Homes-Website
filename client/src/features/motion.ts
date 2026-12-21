const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
let observer: IntersectionObserver | undefined;
let heroPlayed = false;

export function observePageMotion(main: HTMLElement): void {
  observer?.disconnect();
  if (motionPreference.matches) return;

  const hero = main.querySelector(".showroom-hero");
  if (hero && !heroPlayed) {
    hero.classList.add("hero-enter");
    heroPlayed = true;
  }

  if (!("IntersectionObserver" in window)) return;
  observer = new IntersectionObserver((entries, activeObserver) => {
    let stagger = 0;
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      activeObserver.unobserve(target);
      if (!(target instanceof HTMLElement) || !target.isConnected || motionPreference.matches) continue;
      target.style.setProperty("--reveal-step", String(Math.min(stagger++, 2)));
      target.classList.add("reveal-enter");
    }
  }, { rootMargin: "0px 0px -4% 0px", threshold: 0.05 });

  for (const element of main.querySelectorAll(
    ".pub-section-title, .service-entry, .catalog-entry, .material-study figure, .process-steps li, .market-index article, .credibility-strip, .about-lead, .about-editorial .card-photo, .about-history h2, .workshop-timeline > div, .craft-inner > *, .about-values > *, .restoration-story > *, .detail-lead, .faq-list details, .contact-layout > *",
  )) {
    observer.observe(element);
  }
}

motionPreference.addEventListener("change", ({ matches }) => {
  if (!matches) return;
  observer?.disconnect();
  document.querySelectorAll(".hero-enter, .reveal-enter").forEach((element) => {
    element.classList.remove("hero-enter", "reveal-enter");
  });
});
