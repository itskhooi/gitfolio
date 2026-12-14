/* ==========================================================================
   43030 Professional Practice in Computing | Portfolio Interactivity
   Lightweight Vanilla JS aligned with design-taste-frontend (tasteskill 2.5)
   ========================================================================== */

(function () {
  "use strict";

  const root = document.documentElement;

  /* ------------------------------------------------------------------------
     0. Hero Once-on-Load Entrance
     ------------------------------------------------------------------------ */
  if (root.classList.contains("m-enter")) {
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        root.classList.add("m-enter-done");
      });
    });
  }

  /* ------------------------------------------------------------------------
     1. Light / Dark Theme Toggle
     ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById("theme-toggle");
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function syncThemeUI(theme) {
    const isLight = theme === "light";
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(isLight));
      themeToggle.setAttribute(
        "title",
        isLight ? "Switch to dark theme" : "Switch to light theme"
      );
    }
    if (themeMeta) {
      themeMeta.setAttribute("content", isLight ? "#ffffff" : "#0f172a");
    }
  }

  syncThemeUI(root.getAttribute("data-theme") || "dark");

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
      const next = current === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      syncThemeUI(next);
      try {
        localStorage.setItem("portfolio-theme", next);
      } catch (e) {
        // Ignore storage errors in restricted browsing contexts
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  function closeMobileNav() {
    if (!navToggle || !navMenu) return;
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      const isOpen = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", closeMobileNav);
    });

    document.addEventListener("click", function (event) {
      if (
        navMenu.classList.contains("is-open") &&
        !navMenu.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        closeMobileNav();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Active Section Tracking (aria-current="page")
     ------------------------------------------------------------------------ */
  const trackedSections = Array.from(
    document.querySelectorAll("main > section[id]")
  );

  if ("IntersectionObserver" in window && trackedSections.length > 0) {
    const linkById = new Map();
    navLinks.forEach(function (link) {
      const target = link.getAttribute("data-nav-target");
      const href = link.getAttribute("href");
      if (target) {
        linkById.set(target, link);
      } else if (href && href.startsWith("#")) {
        linkById.set(href.slice(1), link);
      }
    });

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const activeLink = linkById.get(entry.target.id);
          if (!activeLink) return;
          navLinks.forEach(function (l) {
            l.removeAttribute("aria-current");
          });
          activeLink.setAttribute("aria-current", "page");
        });
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: 0
      }
    );

    trackedSections.forEach(function (sec) {
      observer.observe(sec);
    });
  }

  /* ------------------------------------------------------------------------
     4. Capability Diagram Pulse Pause Control (motion.md)
     ------------------------------------------------------------------------ */
  const diagramPanel = document.querySelector("[data-diagram-panel]");
  const diagramPauseBtn = document.getElementById("diagram-pause");
  let userPausedDiagram = false;

  if (diagramPanel && diagramPauseBtn) {
    diagramPauseBtn.addEventListener("click", function () {
      userPausedDiagram = !userPausedDiagram;
      diagramPanel.classList.toggle("is-paused", userPausedDiagram);
      diagramPauseBtn.setAttribute("aria-pressed", String(userPausedDiagram));
      diagramPauseBtn.setAttribute(
        "aria-label",
        userPausedDiagram
          ? "Resume diagram pulse animation"
          : "Pause diagram pulse animation"
      );
      diagramPauseBtn.setAttribute(
        "title",
        userPausedDiagram ? "Resume animation" : "Pause animation"
      );
    });

    document.addEventListener("visibilitychange", function () {
      if (userPausedDiagram) return;
      diagramPanel.classList.toggle("is-paused", document.hidden);
    });
  }

  /* ------------------------------------------------------------------------
     5. Expandable / Collapsible Drawers (Assessment 2 & Snowflake Case Study)
     ------------------------------------------------------------------------ */
  const drawerToggles = Array.from(document.querySelectorAll(".drawer-toggle"));

  drawerToggles.forEach(function (btn) {
    const panelId = btn.getAttribute("aria-controls");
    const panel = panelId ? document.getElementById(panelId) : null;
    const labelEl = btn.querySelector(".drawer-label");
    if (!panel) return;

    const closedLabel =
      btn.getAttribute("data-label-closed") ||
      (labelEl ? labelEl.textContent : "Read Full Summary");
    const openLabel =
      btn.getAttribute("data-label-open") || "Hide Full Summary";

    btn.addEventListener("click", function () {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const nextExpanded = !expanded;
      btn.setAttribute("aria-expanded", String(nextExpanded));
      panel.hidden = !nextExpanded;

      if (labelEl) {
        labelEl.textContent = nextExpanded ? openLabel : closedLabel;
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. Image Fallback Detection (Graceful Placeholder Rendering)
     ------------------------------------------------------------------------ */
  const evidenceImages = Array.from(
    document.querySelectorAll(".evidence-media img")
  );

  function evaluateImageState(img) {
    const media = img.closest(".evidence-media");
    if (!media) return;
    if (img.complete) {
      if (img.naturalWidth === 0) {
        media.classList.add("is-missing");
      } else {
        media.classList.remove("is-missing");
      }
    }
  }

  evidenceImages.forEach(function (img) {
    img.addEventListener("error", function () {
      const media = img.closest(".evidence-media");
      if (media) media.classList.add("is-missing");
    });

    img.addEventListener("load", function () {
      const media = img.closest(".evidence-media");
      if (media && img.naturalWidth > 0) {
        media.classList.remove("is-missing");
      }
    });

    evaluateImageState(img);
  });

  /* ------------------------------------------------------------------------
     7. Evidence Screenshot Lightbox Modal
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxFilename = document.getElementById("lightbox-filename");
  const lightboxMissing = document.getElementById("lightbox-missing");
  const lightboxMissingPath = document.getElementById("lightbox-missing-path");
  const lightboxCloseControls = Array.from(
    document.querySelectorAll("[data-lightbox-close]")
  );

  let lastTrigger = null;

  function openLightbox(card, trigger) {
    if (!lightbox || !lightboxImg || !lightboxCaption) return;
    const img = card.querySelector("img");
    const media = card.querySelector(".evidence-media");
    const captionEl = card.querySelector(".evidence-caption") || card.querySelector("figcaption");
    if (!img || !media) return;

    evaluateImageState(img);

    const filename = img.getAttribute("data-filename") || img.getAttribute("src") || "";
    const isMissing = media.classList.contains("is-missing") || img.naturalWidth === 0;

    if (lightboxFilename) {
      lightboxFilename.textContent = filename;
    }

    lightboxCaption.innerHTML = captionEl ? captionEl.innerHTML : img.alt;

    if (isMissing) {
      lightboxImg.hidden = true;
      lightboxImg.removeAttribute("src");
      lightboxImg.alt = "";
      if (lightboxMissing) lightboxMissing.hidden = false;
      if (lightboxMissingPath) lightboxMissingPath.textContent = filename;
    } else {
      if (lightboxMissing) lightboxMissing.hidden = true;
      lightboxImg.hidden = false;
      lightboxImg.src = img.currentSrc || img.src;
      lightboxImg.alt = img.alt;
    }

    lastTrigger = trigger;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";

    const closeBtn = lightbox.querySelector(".lightbox-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
    lastTrigger = null;
  }

  const evidenceCards = Array.from(
    document.querySelectorAll("[data-lightbox-item]")
  );

  evidenceCards.forEach(function (card) {
    const trigger = card.querySelector(".evidence-trigger");
    if (!trigger) return;
    trigger.addEventListener("click", function () {
      openLightbox(card, trigger);
    });
  });

  lightboxCloseControls.forEach(function (el) {
    el.addEventListener("click", closeLightbox);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeLightbox();
      closeMobileNav();
    }
  });
})();
