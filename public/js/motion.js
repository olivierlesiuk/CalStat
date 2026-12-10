const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const targets = document.querySelectorAll(
  "main > h1, main > section, main > aside, main > form, main > nav, .metric-card, .home-art, .home-metric-card, .home-steps article"
);

if (!reducedMotion && targets.length && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("motion-entered");
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  targets.forEach((target, index) => {
    target.classList.add("motion-entry");
    target.style.setProperty("--motion-entry-delay", `${Math.min(index * 70, 280)}ms`);
    observer.observe(target);
  });

  document.documentElement.classList.add("motion-ready");
}
