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
    ".section-title, .band > .pub-wrap, .proof-grid > div, .about-intro-grid > *, .story-grid > *, .workshop-timeline > div, .founder-card, .craft-inner > *, .service-card, .product-card, .category-card, .why-card, .pkg-card, .time-layout > *, .restoration-story > *, .guidebar, .cta-inner, .contact-home > *, .contact-layout > *, .faq-list details, .faq-contact, .showroom-detail > *, .page-hero .pub-wrap",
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
