/**
 * Drivus — core app behaviour
 * Navigation, mobile menu, hero carousel, footer year, toast helper.
 */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    initNavScroll();
    initMobileMenu();
    initHeroCarousel();
    initFooterYear();
    initActiveNavLink();
  });

  /* ---------------- Sticky header ---------------- */
  function initNavScroll() {
    const nav = document.querySelector(".nav");
    if (!nav) return;
    const onScroll = () => nav.classList.toggle("is-solid", window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function initActiveNavLink() {
    const page = (location.pathname.split("/").pop() || "index.html");
    document.querySelectorAll(".nav-links a").forEach((a) => {
      const href = a.getAttribute("href");
      if (href === page || (page === "" && href === "index.html")) {
        a.setAttribute("aria-current", "page");
      }
    });
  }

  /* ---------------- Mobile menu ---------------- */
  function initMobileMenu() {
    const toggle = document.querySelector(".menu-toggle");
    const menu = document.querySelector(".mobile-menu");
    const closeBtn = document.querySelector(".mobile-menu-close");
    if (!toggle || !menu) return;

    function openMenu() {
      menu.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      document.body.classList.add("menu-open");
      const firstLink = menu.querySelector("a, button");
      if (firstLink) firstLink.focus();
    }
    function closeMenu() {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
      toggle.focus();
    }

    toggle.addEventListener("click", () => {
      const isOpen = menu.classList.contains("is-open");
      isOpen ? closeMenu() : openMenu();
    });
    closeBtn && closeBtn.addEventListener("click", closeMenu);

    menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

    document.addEventListener("click", (e) => {
      if (!menu.classList.contains("is-open")) return;
      if (menu.contains(e.target) || toggle.contains(e.target)) return;
      closeMenu();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("is-open")) closeMenu();
    });
  }

  /* ---------------- Footer year ---------------- */
  function initFooterYear() {
    document.querySelectorAll("[data-year]").forEach((el) => {
      el.textContent = new Date().getFullYear();
    });
  }

  /* ---------------- Hero carousel ---------------- */
  function initHeroCarousel() {
    const hero = document.querySelector("[data-hero]");
    if (!hero) return;

    const slides = Array.from(hero.querySelectorAll(".hero-slide"));
    const dots = Array.from(hero.querySelectorAll(".hero-dot"));
    const prevBtn = hero.querySelector(".hero-arrow.is-prev");
    const nextBtn = hero.querySelector(".hero-arrow.is-next");
    const playPauseBtn = hero.querySelector(".hero-playpause");
    const counter = hero.querySelector(".hero-count");
    if (slides.length === 0) return;

    const INTERVAL = 6500;
    hero.style.setProperty("--hero-interval", INTERVAL + "ms");

    let current = Math.max(0, slides.findIndex((s) => s.classList.contains("is-active")));
    if (current === -1) current = 0;
    let timer = null;
    let playing = true;

    function pad(n) { return String(n + 1).padStart(2, "0"); }

    function render() {
      slides.forEach((s, i) => s.classList.toggle("is-active", i === current));
      dots.forEach((d, i) => {
        d.classList.toggle("is-active", i === current);
        d.classList.remove("is-animating");
        d.setAttribute("aria-current", i === current ? "true" : "false");
        // restart the progress animation on the active dot
        if (i === current && playing) {
          void d.offsetWidth; // reflow to restart CSS transition
          d.classList.add("is-animating");
        }
      });
      if (counter) counter.textContent = pad(current) + " / " + pad(slides.length - 1);
    }

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      render();
      restart();
    }
    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    function restart() {
      clearInterval(timer);
      if (playing) timer = setInterval(next, INTERVAL);
    }

    function setPlaying(state) {
      playing = state;
      hero.classList.toggle("is-paused", !playing);
      if (playPauseBtn) {
        playPauseBtn.setAttribute(
          "aria-label",
          playing ? window.DrivusI18n?.t("hero.pause") || "Pause slideshow" : window.DrivusI18n?.t("hero.play") || "Play slideshow"
        );
        playPauseBtn.innerHTML = playing ? iconPause() : iconPlay();
      }
      render();
      restart();
    }

    nextBtn && nextBtn.addEventListener("click", () => { setPlaying(false); next(); });
    prevBtn && prevBtn.addEventListener("click", () => { setPlaying(false); prev(); });
    dots.forEach((d, i) => d.addEventListener("click", () => { setPlaying(false); goTo(i); }));
    playPauseBtn && playPauseBtn.addEventListener("click", () => setPlaying(!playing));

    // Pause on hover / focus (desktop interaction)
    hero.addEventListener("mouseenter", () => clearInterval(timer));
    hero.addEventListener("mouseleave", () => { if (playing) restart(); });
    hero.addEventListener("focusin", () => clearInterval(timer));
    hero.addEventListener("focusout", () => { if (playing) restart(); });

    // Keyboard navigation
    hero.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { setPlaying(false); next(); }
      if (e.key === "ArrowLeft") { setPlaying(false); prev(); }
    });

    // Swipe support (touch)
    let touchStartX = null;
    hero.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
    hero.addEventListener("touchend", (e) => {
      if (touchStartX === null) return;
      const delta = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(delta) > 45) {
        setPlaying(false);
        delta < 0 ? next() : prev();
      }
      touchStartX = null;
    }, { passive: true });

    render();
    restart();
  }

  function iconPause() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/></svg>';
  }
  function iconPlay() {
    return '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
  }

  /* ---------------- Toasts ---------------- */
  function ensureToastRegion() {
    let region = document.querySelector(".toast-region");
    if (!region) {
      region = document.createElement("div");
      region.className = "toast-region";
      region.setAttribute("role", "status");
      region.setAttribute("aria-live", "polite");
      document.body.appendChild(region);
    }
    return region;
  }

  window.DrivusToast = function (type, title, message) {
    const region = ensureToastRegion();
    const toast = document.createElement("div");
    toast.className = "toast is-" + type;
    toast.innerHTML = "<strong>" + title + "</strong><span>" + message + "</span>";
    region.appendChild(toast);
    setTimeout(() => toast.remove(), 6000);
  };
})();
