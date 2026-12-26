/* InterviewForge — "Broadcast Interview Desk" motion layer (Batch 9).
   Animation personality: LOWER-THIRD WIPE — elements slide in from the
   left like TV lower-third graphics (x translate, power3.out, staggered),
   headline wipes in first, red eyebrow bar leads. No bounce, no steps,
   no calm fade-up: everything enters from stage-left, broadcast style.
   Safe by design:
   - No GSAP (CDN fail / offline)  -> does nothing, site works as before.
   - prefers-reduced-motion        -> does nothing.
   - Never hides content via CSS; initial states are set by GSAP only.
   - Transform/opacity only. No scroll-jacking, no pinning, no blur/filter.
   - Never animates inputs, selects, or the live question/mock content.
   - Safety timer force-shows anything still hidden.
   - Idempotent: a second run is a no-op. */
(function () {
  "use strict";
  if (typeof window === "undefined") return;
  if (window.__gsapEnhanceDone) return;
  window.__gsapEnhanceDone = true;

  var gsap = window.gsap;
  if (!gsap) return; // CDN failed: leave the page exactly as it was.
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var hasST = typeof window.ScrollTrigger !== "undefined";
  if (hasST) gsap.registerPlugin(window.ScrollTrigger);

  function visible(el) {
    var r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }
  var CLEAR = "transform,opacity,visibility";

  function run() {
    /* ---------- 1. Top bar slides in from stage-left ---------- */
    var header = document.querySelector("header.topbar");
    if (header && visible(header)) {
      gsap.from(header, {
        x: -28, autoAlpha: 0, duration: 0.55, ease: "power3.out",
        clearProps: CLEAR
      });
    }

    /* ---------- 2. Hero lower-third wipe ----------
       Eyebrow (red bar) leads, headline wipes in behind it, then lede,
       actions, note; the scoreboard panel wipes in last. */
    var hero = document.querySelector(".hero");
    if (hero) {
      var bits = [];
      [".eyebrow", "h1", ".lede", ".hero-actions", ".hero-note"].forEach(function (sel) {
        var el = hero.querySelector(sel);
        if (el && visible(el)) bits.push(el);
      });
      if (bits.length) {
        gsap.from(bits, {
          x: -44, autoAlpha: 0, duration: 0.65, stagger: 0.09,
          ease: "power3.out", delay: 0.05, clearProps: CLEAR
        });
      }
      var panel = hero.querySelector(".hero-panel");
      if (panel && visible(panel)) {
        gsap.from(panel, {
          x: -36, autoAlpha: 0, duration: 0.7, delay: 0.28,
          ease: "power3.out", clearProps: CLEAR
        });
      }
    }

    /* ---------- 3. Desk sections wipe in on scroll ----------
       Panels only (never the live qcard/mock internals or inputs),
       entering from the left like a lower-third graphic. */
    var targets = Array.prototype.slice
      .call(document.querySelectorAll("main .panel, main footer"))
      .filter(visible);

    if (hasST && targets.length) {
      gsap.set(targets, { x: -36, autoAlpha: 0 });
      window.ScrollTrigger.batch(targets, {
        start: "top 94%",
        once: true,
        onEnter: function (batch) {
          gsap.to(batch, {
            x: 0, autoAlpha: 1, duration: 0.65, stagger: 0.08,
            ease: "power3.out", overwrite: true, clearProps: CLEAR
          });
        }
      });
      /* Safety net: anything still hidden after 4s (layout shift, missed
         trigger) is force-shown. Content must never stay invisible. */
      setTimeout(function () {
        targets.forEach(function (el) {
          if (gsap.getProperty(el, "opacity") === 0) {
            gsap.set(el, { clearProps: CLEAR });
          }
        });
      }, 4000);
    }
    /* No ScrollTrigger: panels were never hidden, so nothing to undo. */
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
