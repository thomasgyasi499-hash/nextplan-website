/* NextPlan Technologies - shared page script (home, quote).
   Menu, header shadow, current section in the menu, scroll reveal, and footer year.
   Kept in this file (no inline scripts) so the Content-Security-Policy in firebase.json can block injected scripts. */
(function () {
  "use strict";
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- footer year ----------
  var yr = document.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();

  // ---------- mobile menu ----------
  var btn = document.getElementById("menuBtn"), nav = document.getElementById("mainNav");
  if (btn && nav) {
    var setMenu = function (open) {
      nav.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
    };
    btn.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); btn.focus(); }
    });
    document.addEventListener("click", function (e) {
      if (nav.classList.contains("open") && !nav.contains(e.target) && !btn.contains(e.target)) setMenu(false);
    });
    window.addEventListener("resize", function () { if (window.innerWidth > 860) setMenu(false); });
  }

  // ---------- header shadow once the page scrolls ----------
  var header = document.querySelector("header.site-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // ---------- highlight the menu link of the section on screen (home page) ----------
  if ("IntersectionObserver" in window && nav) {
    var links = {};
    Array.prototype.forEach.call(nav.querySelectorAll('a.l[href^="#"]'), function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var ids = Object.keys(links);
    if (ids.length) {
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          ids.forEach(function (id) { links[id].removeAttribute("aria-current"); });
          if (links[en.target.id]) links[en.target.id].setAttribute("aria-current", "true");
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      ids.forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
    }
  }

  // ---------- gentle reveal for content below the first screen ----------
  // Only elements that start off-screen are hidden, so nothing visible ever flashes; without JS everything shows.
  if (!reduce && "IntersectionObserver" in window) {
    var items = document.querySelectorAll(".head, .card, .shot, .why > div, .steps li, .faq details, .contact");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("rv-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    Array.prototype.forEach.call(items, function (el, i) {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add("rv");
        el.style.transitionDelay = (i % 4) * 70 + "ms";
        io.observe(el);
      }
    });
  }

  // The chat assistant ("Thomas") lives in js/bot.js.
})();
