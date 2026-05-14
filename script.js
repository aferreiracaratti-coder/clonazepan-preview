const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const revealItems = document.querySelectorAll(".section-reveal, .stagger");

// Links editables: cambiar los href="#" del HTML por WhatsApp, Instagram o Maps reales.
const setHeaderState = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 18);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

menuToggle.addEventListener("click", () => {
  document.body.classList.toggle("menu-open");
});

nav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    document.body.classList.remove("menu-open");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    document.body.classList.remove("menu-open");
  }
});

// Fallback de assets: si una imagen no existe, usa data-fallback sin romper la preview.
document.querySelectorAll("img[data-fallback]").forEach((image) => {
  image.addEventListener(
    "error",
    () => {
      const fallback = image.dataset.fallback;
      if (fallback && image.src.indexOf(fallback) === -1) {
        image.src = fallback;
      }
    },
    { once: true }
  );
});

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reducedMotion) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const item = entry.target;
        const siblings = [...item.parentElement.querySelectorAll(".stagger")];
        const staggerIndex = siblings.indexOf(item);

        if (staggerIndex >= 0) {
          item.style.transitionDelay = `${Math.min(staggerIndex * 65, 260)}ms`;
        }

        item.classList.add("is-visible");
        observer.unobserve(item);
      });
    },
    {
      threshold: 0.08,
      rootMargin: "0px 0px 12% 0px",
    }
  );

  revealItems.forEach((item) => observer.observe(item));
}
