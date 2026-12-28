/* Small, dependency-free enhancements. Core content is always in index.html. */
(() => {
  "use strict";

  const config = window.PORTFOLIO_CONFIG || {};
  const nav = document.querySelector(".primary-nav");
  const toggle = document.querySelector(".nav-toggle");
  const links = [...document.querySelectorAll(".primary-nav a")];

  // The menu remains visible without JavaScript; enable the mobile toggle only here.
  if (nav && toggle) {
    document.documentElement.classList.add("nav-ready");
    const closeMenu = () => {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
      nav.classList.remove("is-open");
    };
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      nav.classList.toggle("is-open", open);
    });
    links.forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        closeMenu();
        toggle.focus();
      }
    });
    window.matchMedia("(min-width: 951px)").addEventListener("change", closeMenu);
  }

  // Update the current section indicator as a reader scrolls.
  if ("IntersectionObserver" in window) {
    const sections = [...document.querySelectorAll("main section[id]")];
    const setCurrent = id => {
      links.forEach(link => {
        if (link.getAttribute("href") === "#" + id) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    };
    const updateCurrent = () => {
      const headerHeight = document.querySelector(".site-header").offsetHeight;
      let current = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= headerHeight + 95) current = section;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = sections[sections.length - 1];
      }
      if (current) setCurrent(current.id);
    };
    let pending = false;
    window.addEventListener("scroll", () => {
      if (!pending) {
        pending = true;
        requestAnimationFrame(() => { updateCurrent(); pending = false; });
      }
    }, { passive: true });
    window.addEventListener("resize", updateCurrent);
    updateCurrent();
  }

  // Resolve links without inventing profile URLs or completed work.
  const lookup = key => {
    const [project, field] = key.split(".");
    return field ? config.projects?.[project]?.[field] : config[key];
  };
  const isHttp = value => /^https?:\/\/[^\s]+$/i.test(value);
  const isLocalAsset = value => /^(?:\.\/)?assets\/[a-z0-9_./% -]+$/i.test(value) && !value.includes("..");

  document.querySelectorAll("[data-link]").forEach(anchor => {
    const key = anchor.dataset.link;
    const value = String(lookup(key) || "").trim();
    let url = "";
    if (key === "email" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      url = "mailto:" + value;
    } else if (key === "cv" && (isHttp(value) || isLocalAsset(value))) {
      url = value;
    } else if (key !== "email" && key !== "cv" && isHttp(value)) {
      url = value;
    }
    if (!url) return;

    anchor.href = url;
    anchor.removeAttribute("aria-disabled");
    if (key === "cv") {
      if (isLocalAsset(value)) anchor.setAttribute("download", "");
      const note = document.querySelector('[data-note="cv"]');
      if (note) note.hidden = true;
    } else if (key !== "email") {
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
    }
    const contactLabel = [...document.querySelectorAll("[data-contact-label]")]
      .find(label => label.dataset.contactLabel === key);
    if (contactLabel) contactLabel.textContent = key === "email" ? value : "Open profile";
  });

  // Real screenshots replace the honest placeholders only when an image loads.
  document.querySelectorAll("[data-project-image]").forEach(image => {
    const details = config.projects?.[image.dataset.projectImage];
    const source = String(details?.screenshot || "").trim();
    if (!isLocalAsset(source) && !isHttp(source)) return;
    image.addEventListener("load", () => {
      image.hidden = false;
      const placeholder = image.parentElement.querySelector(".media-placeholder");
      if (placeholder) placeholder.hidden = true;
    }, { once: true });
    image.alt = details.screenshotAlt || "Screenshot of the project";
    image.src = source;
  });

  // Animations are opt-in, never hide content when JS or the API is unavailable.
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll("[data-reveal]").forEach(element => {
      element.classList.add("will-reveal");
      observer.observe(element);
    });
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
})();
