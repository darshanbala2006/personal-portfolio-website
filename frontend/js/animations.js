/**
 * Scroll reveal animations, hero typing effect, progress bar fills,
 * active navbar scroll-spy, and back-to-top button behavior.
 */
window.PortfolioAnimations = (function () {
  function initTypingEffect() {
    const target = document.getElementById("typedRole");
    if (!target) return;

    const phrases = [
      "Full Stack Developer",
      "Python & Flask Engineer",
      "MongoDB & MySQL Architect",
      "Responsive UI Builder",
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function tick() {
      const currentPhrase = phrases[phraseIndex];
      if (isDeleting) {
        charIndex -= 1;
      } else {
        charIndex += 1;
      }

      target.textContent = currentPhrase.slice(0, charIndex);

      let delay = isDeleting ? 42 : 78;
      if (!isDeleting && charIndex === currentPhrase.length) {
        delay = 1800;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 360;
      }

      window.setTimeout(tick, delay);
    }

    tick();
  }

  function observeReveals() {
    const revealEls = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      animateAllSkillBars();
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            const bars = entry.target.querySelectorAll(".skill-progress-bar[data-level]");
            bars.forEach((bar) => {
              bar.style.width = `${bar.getAttribute("data-level")}%`;
            });
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  function animateAllSkillBars() {
    document.querySelectorAll(".skill-progress-bar[data-level]").forEach((bar) => {
      bar.style.width = `${bar.getAttribute("data-level")}%`;
    });
  }

  function initScrollNavigation() {
    const navbar = document.getElementById("mainNavbar");
    const backToTop = document.getElementById("backToTopBtn");
    const navLinks = document.querySelectorAll(".navbar .nav-link[href^='#']");
    const sections = Array.from(navLinks)
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    function onScroll() {
      const scrollY = window.scrollY;

      if (navbar) {
        navbar.classList.toggle("navbar-scrolled", scrollY > 24);
      }
      if (backToTop) {
        backToTop.classList.toggle("show", scrollY > 380);
      }

      const offset = scrollY + 130;
      let activeId = sections[0] ? sections[0].id : "home";
      for (const sec of sections) {
        if (offset >= sec.offsetTop) {
          activeId = sec.id;
        }
      }

      navLinks.forEach((link) => {
        const isMatch = link.getAttribute("href") === `#${activeId}`;
        link.classList.toggle("active", isMatch);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backToTop) {
      backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Close mobile navbar collapse after clicking a nav link
    const navCollapse = document.getElementById("navbarNav");
    if (navCollapse && window.bootstrap) {
      navLinks.forEach((link) => {
        link.addEventListener("click", function () {
          if (navCollapse.classList.contains("show")) {
            window.bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
          }
        });
      });
    }
  }

  function init() {
    initTypingEffect();
    observeReveals();
    initScrollNavigation();
  }

  return { init, observeReveals };
})();
