/* NextPlan Technologies - shared page script (home, quote).
   Menu, header shadow, current section in the menu, scroll reveal, footer year and the "Ask a question" assistant.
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

  // ---------- "Ask a question" assistant ----------
  var P = document.getElementById("bot"), O = document.getElementById("botOpen");
  if (!P || !O) return;
  var WA = "233202231072";
  var wa = function (t) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(t); };
  var A = {
    services: "We build five things:\n• Business websites\n• Online shops (e-commerce)\n• Management systems (schools, shops, offices)\n• Inventory and sales systems with reports\n• Custom software built around your business\n\nTap a service in the Services section to request a quote on WhatsApp.",
    price: "Our starting prices:\n• Business website: from GH₵2,500\n• Online shop: from GH₵4,500\n• Management system: GH₵3,000 – 6,000\n• Inventory & sales system: GH₵3,000 – 6,000\n• Custom software: from GH₵3,000\n\nThe final price depends on what you need. Request a quote and we confirm the price before any work starts.",
    order: "Ordering is simple: tap any service on this page, answer a few quick questions, and WhatsApp opens with your request already written. Press send and we reply with the details and a price.",
    time: "The time depends on the size of the work. A small website is quicker than a full management system. We give you the timeline together with the price, before work starts.",
    work: "You can see our work in the Our work section: the 4-U Mall online shop, the Gracious Pearl Driving Academy website and management system, and the New Trend Global inventory and field sales systems.",
    phone: "Yes. Our websites and systems work on phones, tablets and computers.",
    contact: "WhatsApp: +233 20 223 1072\nCall: +233 20 223 1072 or +233 54 747 3696\nWe are based in Ghana and work with clients worldwide, online.",
    support: "Yes. After your website or system is published we can help with questions and changes. Ask us on WhatsApp about support for your project.",
    hello: "Hello, welcome to NextPlan Technologies. How can we help you today? You can choose a question below or type your own.",
    thanks: "You are welcome. If you need anything else, we are here to help. For more information, contact us on WhatsApp.",
    momo: "Yes. We can add MoMo and card payments to your website or shop, like the 4-U Mall online shop we built. Tell us on WhatsApp which payment options you need.",
    who: "NextPlan Technologies is a software company based in Ghana, serving clients worldwide. We build websites and business systems for schools, shops, distributors and other businesses."
  };
  var K = [
    ["thanks", /^(ok|okay|thanks|thank you|thank u|great|nice|good|alright|cool|noted|fine)[\s.!]*$/],
    ["hello", /^(hi|hello|hey|good (morning|afternoon|evening)|greetings)[\s.!]*$/],
    ["price", /price|cost|how much|charge|fee|cheap|afford|quote|estimate|budget/],
    ["time", /how long|time|days|weeks|duration|deliver|when|ready|fast|quick/],
    ["order", /order|start|begin|hire|get started|how do i|how can i|request|book/],
    ["contact", /phone number|your number|contact|call|whatsapp|reach|email|location|where are you|address|office/],
    ["momo", /momo|mobile money|card payment|paystack|online payment|accept payment|payment gateway/],
    ["phone", /on (a |my )?(phone|mobile)|tablet|device|android|iphone|responsive|mobile friendly/],
    ["work", /your work|past work|portfolio|example|sample|projects?\b|done before|show me|screenshot|demo/],
    ["support", /support|help after|maintain|maintenance|hosting|after (it|the)/],
    ["services", /service|offer|do you do|what do you|build|website|system|inventory|software|app|school|shop|e-?commerce|management/],
    ["who", /who|about|company|nextplan/]
  ];
  var M = document.getElementById("botM"), I = document.getElementById("botI");
  function add(t, c) { var d = document.createElement("div"); d.className = "msg " + c; d.textContent = t; M.appendChild(d); M.scrollTop = M.scrollHeight; return d; }
  function link(text, href) {
    var d = document.createElement("div"); d.className = "msg b";
    var a = document.createElement("a"); a.href = href; a.target = "_blank"; a.rel = "noopener"; a.textContent = text + " →";
    d.appendChild(a); M.appendChild(d); M.scrollTop = M.scrollHeight;
  }
  function chips() {
    var d = document.createElement("div"); d.className = "chips";
    [["What do you offer?", "services"], ["How much does it cost?", "price"], ["How do I order?", "order"], ["How long does it take?", "time"], ["Show me your work", "work"], ["Contact", "contact"]].forEach(function (x) {
      var b = document.createElement("button"); b.type = "button"; b.textContent = x[0];
      b.addEventListener("click", function () { ask(x[0], x[1]); });
      d.appendChild(b);
    });
    M.appendChild(d); M.scrollTop = M.scrollHeight;
  }
  function ask(q, key) {
    add(q, "u");
    if (!key) { var s = q.toLowerCase(); for (var i = 0; i < K.length; i++) { if (K[i][1].test(s)) { key = K[i][0]; break; } } }
    setTimeout(function () {
      if (key) {
        add(A[key], "b");
        if (key === "price" || key === "order" || key === "contact" || key === "thanks") link("Chat on WhatsApp", wa("Hello NextPlan Technologies, I would like to discuss a project."));
      } else {
        add("Thank you for your question. For more information, please contact us on WhatsApp and our team will respond personally.", "b");
        link("Contact us on WhatsApp", wa("Hello NextPlan Technologies, I have a question: " + q));
      }
    }, 350);
  }
  function open() {
    P.classList.add("open"); P.setAttribute("aria-hidden", "false"); O.hidden = true; O.setAttribute("aria-expanded", "true");
    if (!M.children.length) { add("Welcome to NextPlan Technologies. How can we help you today? Choose a question below or type your own.", "b"); chips(); }
    I.focus();
  }
  function close() { P.classList.remove("open"); P.setAttribute("aria-hidden", "true"); O.hidden = false; O.setAttribute("aria-expanded", "false"); O.focus(); }
  O.addEventListener("click", open);
  document.getElementById("botClose").addEventListener("click", close);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && P.classList.contains("open")) close(); });
  document.getElementById("botF").addEventListener("submit", function (e) {
    e.preventDefault(); var q = I.value.trim(); if (!q) return; I.value = ""; ask(q.slice(0, 300));
  });
})();
