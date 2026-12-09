


/* =========================================
   ASTRAL — PORTFOLIO INTERACTIONS
========================================= */


/* 01. MOBILE NAVIGATION */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

  const closeMenu = () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen =
      menuToggle.getAttribute("aria-expanded") === "true";

    menuToggle.setAttribute(
      "aria-expanded",
      String(!isOpen)
    );

    navLinks.classList.toggle("open", !isOpen);
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", event => {
    if (
      !navLinks.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMenu();
      menuToggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 700) {
      closeMenu();
    }
  });

}


/* 02. AUTOMATIC FOOTER YEAR */

const yearElement = document.querySelector("#year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


/* 03. ACTIVE NAVIGATION */

const sections = document.querySelectorAll(
  "#home, #work, #about, #process, #skills, #contact"
);

const navigationLinks = document.querySelectorAll(
  ".nav-links a"
);

if ("IntersectionObserver" in window && sections.length) {

  const sectionObserver = new IntersectionObserver(
    entries => {

      entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const currentId = entry.target.id;

        navigationLinks.forEach(link => {

          const isActive =
            link.getAttribute("href") === `#${currentId}`;

          link.classList.toggle("active", isActive);

        });

      });

    },
    {
      rootMargin: "-35% 0px -55% 0px",
      threshold: 0
    }
  );

  sections.forEach(section => {
    sectionObserver.observe(section);
  });

}


/* 04. SCROLL REVEAL */

const revealElements = document.querySelectorAll(
  ".section-heading, " +
  ".intro-inner, " +
  ".project-card, " +
  ".astral-about-visual, " +
  ".astral-about-content, " +
  ".astral-process-card, " +
  ".astral-skill-card, " +
  ".contact-copy, " +
  ".contact-side"
);

const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (
  "IntersectionObserver" in window &&
  !reduceMotion
) {

  revealElements.forEach((element, index) => {

    element.classList.add("reveal");

    element.style.setProperty(
      "--reveal-delay",
      `${(index % 4) * 90}ms`
    );

  });

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        entry.target.classList.add("is-visible");

        observer.unobserve(entry.target);

      });

    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

} else {

  revealElements.forEach(element => {
    element.classList.add("is-visible");
  });

}


/* 05. SCROLL PROGRESS */

const header = document.querySelector(".header");

if (header) {

  const progressBar = document.createElement("div");

  progressBar.className = "scroll-progress";

  header.appendChild(progressBar);

  let ticking = false;

  const updateProgress = () => {

    const scrollableHeight =
      document.documentElement.scrollHeight -
      window.innerHeight;

    const progress = scrollableHeight > 0
      ? window.scrollY / scrollableHeight
      : 0;

    progressBar.style.transform =
      `scaleX(${Math.min(Math.max(progress, 0), 1)})`;

    ticking = false;

  };

  window.addEventListener("scroll", () => {

    if (!ticking) {

      window.requestAnimationFrame(updateProgress);

      ticking = true;

    }

  }, { passive: true });

  window.addEventListener("resize", updateProgress);

  updateProgress();

}


/* 06. HERO VISUAL INTERACTION */

const hero = document.querySelector(".hero");
const heroVisual = document.querySelector(".hero-visual");

const finePointer = window.matchMedia(
  "(pointer: fine)"
).matches;

if (
  hero &&
  heroVisual &&
  finePointer &&
  !reduceMotion
) {

  hero.addEventListener("mousemove", event => {

    const bounds = hero.getBoundingClientRect();

    const x =
      (event.clientX - bounds.left) / bounds.width - 0.5;

    const y =
      (event.clientY - bounds.top) / bounds.height - 0.5;

    heroVisual.style.transform =
      `translate(${x * 10}px, ${y * 10}px)`;

  });

  hero.addEventListener("mouseleave", () => {

    heroVisual.style.transform =
      "translate(0, 0)";

  });

}


/* 07. PAGE READY */

document.documentElement.classList.add("astral-ready");
