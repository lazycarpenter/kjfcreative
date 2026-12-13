/* KJF Creative — portfolio scripts
   1. Header border on scroll
   2. Editor notes toggle ([CONFIRM] flags), remembered between pages
   3. Lightbox for figures (click, arrow keys, Esc, swipe on touch)
   4. Reveal on scroll
   5. Footer year
   No dependencies. Everything degrades gracefully if JS is off. */
(function () {
  "use strict";

  var doc = document;
  var body = doc.body;

  /* 1. Header ------------------------------------------------------------ */
  var header = doc.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* 1b. Light / dark theme (dark by default; head script applies it before paint) */
  var THEME_KEY = "kjf-theme";
  var root = doc.documentElement;
  var themeToggles = doc.querySelectorAll("[data-theme-toggle]");
  function labelTheme() {
    var dark = root.getAttribute("data-theme") !== "light";
    themeToggles.forEach(function (btn) {
      btn.textContent = dark ? "Light" : "Dark";
      btn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    });
  }
  labelTheme();
  themeToggles.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
      labelTheme();
    });
  });

  /* 2. Editor notes ------------------------------------------------------ */
  var NOTES_KEY = "kjf-notes-v2"; /* hidden by default; the footer toggle shows them */
  var storage = {
    get: function () { try { return localStorage.getItem(NOTES_KEY); } catch (e) { return null; } },
    set: function (v) { try { localStorage.setItem(NOTES_KEY, v); } catch (e) {} }
  };
  var toggles = doc.querySelectorAll("[data-notes-toggle]");
  function applyNotes(state) {
    var off = state === "off";
    body.classList.toggle("notes-off", off);
    toggles.forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(!off));
      if (btn.classList.contains("notes-toggle")) {
        btn.textContent = off ? "Show editor notes" : "Hide editor notes";
      }
    });
  }
  applyNotes(storage.get() || "off");
  toggles.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = body.classList.contains("notes-off") ? "on" : "off";
      storage.set(next);
      applyNotes(next);
    });
  });
  var count = doc.querySelectorAll(".confirm").length;
  doc.querySelectorAll("[data-note-count]").forEach(function (el) { el.textContent = count; });

  /* 3. Lightbox ---------------------------------------------------------- */
  var frames = Array.prototype.slice.call(doc.querySelectorAll(".fig .frame"));
  if (frames.length) {
    var box = doc.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Enlarged image");
    box.innerHTML =
      '<div class="lightbox-bar"><span class="lightbox-count"></span>' +
      '<div class="lightbox-nav">' +
      '<button type="button" data-lb="prev" aria-label="Previous image">&larr;</button>' +
      '<button type="button" data-lb="next" aria-label="Next image">&rarr;</button>' +
      '<button type="button" data-lb="close" aria-label="Close">Close</button>' +
      "</div></div>" +
      '<div class="lightbox-stage"><img alt=""></div>' +
      '<div class="lightbox-caption"></div>';
    body.appendChild(box);

    var lbImg = box.querySelector("img");
    var lbCap = box.querySelector(".lightbox-caption");
    var lbCount = box.querySelector(".lightbox-count");
    var current = 0;
    var lastFocus = null;

    var show = function (i) {
      current = (i + frames.length) % frames.length;
      var frame = frames[current];
      var img = frame.querySelector("img");
      var cap = frame.closest("figure").querySelector("figcaption .cap-text");
      lbImg.src = frame.getAttribute("data-full") || img.currentSrc || img.src;
      lbImg.alt = img.alt;
      lbCap.innerHTML = cap ? cap.innerHTML : "";
      lbCount.textContent = (current + 1) + " / " + frames.length;
    };
    var open = function (i) {
      lastFocus = doc.activeElement;
      show(i);
      box.classList.add("is-open");
      body.classList.add("lightbox-open");
      box.querySelector('[data-lb="close"]').focus();
    };
    var close = function () {
      box.classList.remove("is-open");
      body.classList.remove("lightbox-open");
      if (lastFocus) lastFocus.focus();
    };

    frames.forEach(function (frame, i) {
      frame.addEventListener("click", function (e) { e.preventDefault(); open(i); });
    });
    box.addEventListener("click", function (e) {
      var action = e.target.getAttribute("data-lb");
      if (action === "prev") show(current - 1);
      else if (action === "next") show(current + 1);
      else if (action === "close" || e.target === box || e.target.classList.contains("lightbox-stage")) close();
    });
    /* Touch: swipe left/right to change image, swipe down to close.
       Two-finger pinch and an already zoomed-in page are left to the browser. */
    var stage = box.querySelector(".lightbox-stage");
    var sx = 0, sy = 0, dx = 0, dy = 0, t0 = 0, axis = null, tracking = false, swiped = false;
    var zoomed = function () { return window.visualViewport && window.visualViewport.scale > 1.01; };
    var settle = function (transform) {
      lbImg.style.transition = "transform .22s ease, opacity .22s ease";
      lbImg.style.transform = transform || "";
      lbImg.style.opacity = "";
    };
    stage.addEventListener("touchstart", function (e) {
      if (e.touches.length !== 1 || zoomed()) { tracking = false; settle(); return; }
      tracking = true; swiped = false; axis = null; dx = dy = 0;
      sx = e.touches[0].clientX; sy = e.touches[0].clientY; t0 = Date.now();
      lbImg.style.transition = "none";
    }, { passive: true });
    stage.addEventListener("touchmove", function (e) {
      if (!tracking) return;
      if (e.touches.length !== 1) { tracking = false; settle(); return; }
      dx = e.touches[0].clientX - sx; dy = e.touches[0].clientY - sy;
      if (!axis && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
        axis = Math.abs(dx) > Math.abs(dy) ? "x" : (dy > 0 ? "y" : "none");
      }
      if (axis === "x" || axis === "y") e.preventDefault();
      if (axis === "x") lbImg.style.transform = "translateX(" + dx + "px)";
      else if (axis === "y") {
        lbImg.style.transform = "translateY(" + Math.max(0, dy) + "px)";
        lbImg.style.opacity = Math.max(0.3, 1 - dy / 400);
      }
    }, { passive: false });
    stage.addEventListener("touchend", function () {
      if (!tracking) return;
      tracking = false;
      setTimeout(function () { swiped = false; }, 400);
      var fast = Date.now() - t0 < 300;
      if (axis === "x" && (Math.abs(dx) > 60 || (fast && Math.abs(dx) > 25))) {
        swiped = true;
        var dir = dx < 0 ? 1 : -1;
        settle("translateX(" + (-dir * 40) + "px)");
        lbImg.style.opacity = "0";
        setTimeout(function () {
          show(current + dir);
          lbImg.style.transition = "none";
          lbImg.style.transform = "translateX(" + (dir * 40) + "px)";
          lbImg.style.opacity = "0";
          void lbImg.offsetWidth;
          settle();
        }, 160);
      } else if (axis === "y" && (dy > 100 || (fast && dy > 40))) {
        swiped = true;
        close();
        setTimeout(function () { lbImg.style.transition = "none"; lbImg.style.transform = ""; lbImg.style.opacity = ""; }, 220);
      } else {
        if (axis) swiped = true;
        settle();
      }
    });
    stage.addEventListener("touchcancel", function () { tracking = false; settle(); });
    // a swipe shouldn't also count as a tap on the backdrop
    box.addEventListener("click", function (e) {
      if (swiped) { swiped = false; e.stopImmediatePropagation(); }
    }, true);

    doc.addEventListener("keydown", function (e) {
      if (!box.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") show(current + 1);
      else if (e.key === "ArrowLeft") show(current - 1);
      else if (e.key === "Tab") {
        // keep focus inside the dialog
        var btns = box.querySelectorAll("button");
        var first = btns[0], last = btns[btns.length - 1];
        if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* 4. Reveal on scroll -------------------------------------------------- */
  var revealEls = doc.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* 5. Footer year ------------------------------------------------------- */
  doc.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
