/* NextPlan Technologies - quick quote form
   Tap a service (home page or /quote) -> short business form -> check message -> send on WhatsApp.
   ------------------------------------------------------------------
   EDIT SERVICES, PRICES AND BUDGET OPTIONS HERE.
   from: 2500            shows "From GH₵2,500"
   from: 3000, to: 6000  shows "GH₵3,000 – GH₵6,000"
   from: null            shows "Price on request"                     */
var SERVICES = [
  { id: "website", title: "Business Website", from: 2500,
    desc: "A professional website for your business with your services, logo, WhatsApp button and contact details.",
    includes: "Up to 5 pages, works on phones, contact form, 1 month of support",
    budgets: ["GH₵2,500 – 4,000", "GH₵4,000 – 6,000", "Above GH₵6,000", "Not sure yet"] },
  { id: "shop", title: "Online Shop (E-commerce)", from: 4500,
    desc: "Sell online with product pages, MoMo and card payments, orders and delivery tracking.",
    includes: "Up to 30 products, MoMo and card checkout, order alerts on WhatsApp",
    budgets: ["GH₵4,500 – 7,000", "GH₵7,000 – 10,000", "Above GH₵10,000", "Not sure yet"] },
  { id: "management", title: "Management System", from: 3000, to: 6000,
    desc: "Replace paper records for schools, shops, offices and training centres: records, payments, receipts and reports.",
    includes: "Records, payments and receipts, staff logins, printable reports, training",
    budgets: ["GH₵3,000 – 4,000", "GH₵4,000 – 6,000", "Above GH₵6,000", "Not sure yet"] },
  { id: "inventory", title: "Inventory & Sales System", from: 3000, to: 6000,
    desc: "Stock levels, sales, receipts, credit customers, low-stock warnings and daily/monthly reports.",
    includes: "Products and stock, sales and receipts, low-stock alerts, reports",
    budgets: ["GH₵3,000 – 4,000", "GH₵4,000 – 6,000", "Above GH₵6,000", "Not sure yet"] },
  { id: "custom", title: "Custom Software", from: 3000,
    desc: "Booking pages, quotation tools, trackers or anything built around the way your business works.",
    includes: "One focused tool, e.g. a booking page or quotation calculator",
    budgets: ["GH₵3,000 – 5,000", "GH₵5,000 – 10,000", "Above GH₵10,000", "Not sure yet"] }
];
var WHATSAPP = "233202231072";
var WHEN = ["As soon as possible", "Within 2 weeks", "Within 1 month", "I'm flexible"];
var DOMAIN = ["Yes", "No", "Not sure"];
/* ------------------------------------------------------------------ */

(function () {
  var ICONS = {
    website: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M3 9h18M8 21h8M12 17v4"/>',
    shop: '<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.6 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 7H6"/>',
    management: '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
    inventory: '<path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8M12 13v8"/>',
    custom: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>'
  };
  var KEY = "np_quote_v2";
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var cedi = function (n) { return "GH₵" + Number(n).toLocaleString("en-GH"); };
  var price = function (s) { return !s.from ? "Price on request" : (s.to && s.to > s.from ? cedi(s.from) + " – " + cedi(s.to) : "From " + cedi(s.from)); };
  var icon = function (id) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + ICONS[id] + "</svg>"; };
  var byId = function (id) { for (var i = 0; i < SERVICES.length; i++) if (SERVICES[i].id === id) return SERVICES[i]; return null; };

  // ---------- saved details (kept while the tab is open, so refresh/Back never loses them) ----------
  var saved = {};
  try { saved = JSON.parse(sessionStorage.getItem(KEY) || "{}") || {}; } catch (e) { saved = {}; }
  var store = function () { try { sessionStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {} };

  // ---------- service cards on /quote ----------
  var grid = document.getElementById("qServices");
  if (grid) {
    grid.innerHTML = SERVICES.map(function (s) {
      return '<a class="q-card" href="/quote#quote-' + s.id + '" data-service="' + s.id + '">' +
        '<span class="q-ico" aria-hidden="true">' + icon(s.id) + "</span>" +
        '<span class="q-title">' + esc(s.title) + "</span>" +
        '<span class="q-desc">' + esc(s.desc) + "</span>" +
        (s.includes ? '<span class="q-inc"><b>Includes:</b> ' + esc(s.includes) + "</span>" : "") +
        '<span class="q-price">' + esc(price(s)) + "</span>" +
        '<span class="q-go">Get a quote &rarr;</span></a>';
    }).join("");
  }

  // ---------- the form dialog ----------
  var dlg = document.createElement("dialog");
  dlg.className = "qd";
  dlg.setAttribute("aria-labelledby", "qdTitle");
  dlg.innerHTML =
    '<div class="qd-head"><span class="q-ico qd-ico" id="qdIco" aria-hidden="true"></span>' +
    '<div><h2 id="qdTitle"></h2><small id="qdPrice"></small></div>' +
    '<button class="qd-x" type="button" data-close aria-label="Close">&times;</button></div>' +
    '<form id="qdForm" novalidate><div class="qd-body" id="qdBody"></div>' +
    '<div class="qd-foot"><button class="btn qd-btn" type="button" data-close>Cancel</button>' +
    '<button class="btn btn-wa qd-btn" type="submit">Continue &rarr;</button></div></form>' +
    '<div id="qdPreview" hidden><div class="qd-body"><p class="qd-grp">Your request</p><div class="qd-chat"><div class="qd-bubble" id="qdBubble"></div></div>' +
    '<p class="qd-note">Tap <b>Send on WhatsApp</b>. WhatsApp opens with this message ready; just press send.</p></div>' +
    '<div class="qd-foot"><button class="btn qd-btn" type="button" id="qdEdit">&larr; Edit</button>' +
    '<a class="btn btn-wa qd-btn" id="qdSend" target="_blank" rel="noopener">Send on WhatsApp</a></div></div>' +
    '<div id="qdDone" hidden><div class="qd-body qd-done"><div class="qd-ok" aria-hidden="true">&#10003;</div><h3>Thank you!</h3>' +
    '<p>If WhatsApp did not open, <a id="qdAgain" target="_blank" rel="noopener">tap here to send your request</a>. We usually reply the same day.</p></div>' +
    '<div class="qd-foot"><span></span><button class="btn qd-btn" type="button" data-close>Close</button></div></div>';
  document.body.appendChild(dlg);
  var form = dlg.querySelector("#qdForm"), body = dlg.querySelector("#qdBody");
  var preview = dlg.querySelector("#qdPreview"), done = dlg.querySelector("#qdDone");
  var cur = null;

  function chips(name, opts) {
    return '<div class="qd-chips">' + opts.map(function (o) {
      return '<label><input type="radio" name="' + name + '" value="' + esc(o) + '"' + (saved[name] === o ? " checked" : "") + ">" + esc(o) + "</label>";
    }).join("") + '</div><p class="qd-err" id="qe-' + name + '"></p>';
  }
  function input(name, label, attrs) {
    return '<div class="qd-f"><label for="qd-' + name + '">' + label + '</label><input id="qd-' + name + '" name="' + name + '" ' + attrs +
      ' value="' + esc(saved[name] || "") + '"><p class="qd-err" id="qe-' + name + '"></p></div>';
  }
  function render(s) {
    var budgetOk = s.budgets.indexOf(saved.budget) >= 0;
    if (!budgetOk) delete saved.budget; // budget options differ per service
    body.innerHTML =
      '<p class="qd-grp">Your business</p>' +
      input("biz", "Business name", 'autocomplete="organization" maxlength="120" placeholder="e.g. Asante Home Appliances"') +
      input("about", "What does your business do?", 'maxlength="200" placeholder="e.g. We sell kitchen appliances in Kumasi."') +
      '<fieldset class="qd-f"><legend>When do you need it?</legend>' + chips("when", WHEN) + "</fieldset>" +
      '<fieldset class="qd-f"><legend>What is your budget?</legend>' + chips("budget", s.budgets) + "</fieldset>" +
      '<fieldset class="qd-f"><legend>Do you have a domain name? <span>(e.g. yourbusiness.com)</span></legend>' + chips("domain", DOMAIN) + "</fieldset>" +
      '<p class="qd-grp">Your details</p><div class="qd-two">' +
      input("name", "Your name", 'autocomplete="name" maxlength="100"') +
      input("phone", "WhatsApp number", 'type="tel" inputmode="tel" autocomplete="tel" placeholder="e.g. 024 123 4567 or +44 7700 900123"') + "</div>" +
      '<p class="qd-note tight">Outside Ghana? Include your country code, e.g. +44, +1, +234.</p>';
  }
  function show(part) { form.hidden = part !== "form"; preview.hidden = part !== "preview"; done.hidden = part !== "done"; dlg.scrollTop = 0; }

  function open(id, fromHistory) {
    var s = byId(id); if (!s) return;
    cur = s;
    dlg.querySelector("#qdIco").innerHTML = icon(s.id);
    dlg.querySelector("#qdTitle").textContent = s.title;
    dlg.querySelector("#qdPrice").textContent = price(s);
    render(s); show("form");
    if (!dlg.open) dlg.showModal();
    if (!fromHistory) history.pushState({ quote: id }, "", location.pathname + location.search + "#quote-" + id); // Back closes the form
    var first = form.querySelector("input"); if (first && !first.value) first.focus();
  }
  function close() { if (dlg.open) dlg.close(); }
  dlg.addEventListener("close", function () { if (/^#quote-/.test(location.hash)) history.back(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg || e.target.closest("[data-close]")) close(); });
  window.addEventListener("popstate", function () {
    var m = location.hash.match(/^#quote-([a-z]+)$/);
    if (m) open(m[1], true); else if (dlg.open) { cur = null; dlg.close(); }
  });

  form.addEventListener("input", function (e) {
    if (!e.target.name) return;
    saved[e.target.name] = e.target.value; store();
    var er = document.getElementById("qe-" + e.target.name); if (er) er.textContent = "";
    e.target.classList.remove("bad");
  });

  function phone(v) {
    var d = String(v || "").replace(/[\s\-().]/g, "").replace(/^00/, "+");
    if (/^\+?233[2-5]\d{8}$/.test(d)) return "0" + d.replace(/^\+?233/, "");   // Ghana
    if (/^0[2-5]\d{8}$/.test(d)) return d;                                       // Ghana, local format
    if (/^\+[1-9]\d{7,14}$/.test(d)) return d;                                   // any other country, with country code
    return null;
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var first = null;
    function need(name, ok, msg) {
      if (ok) return;
      document.getElementById("qe-" + name).textContent = msg;
      var el = form.querySelector('[name="' + name + '"]');
      if (el.type !== "radio") el.classList.add("bad");
      first = first || el;
    }
    var v = function (n) { return String(saved[n] || "").trim(); };
    need("biz", v("biz").length >= 2, "Enter your business name.");
    need("about", v("about").length >= 5, "Tell us briefly what your business does.");
    need("when", WHEN.indexOf(saved.when) >= 0, "Choose when you need it.");
    need("budget", cur.budgets.indexOf(saved.budget) >= 0, "Choose your budget.");
    need("domain", DOMAIN.indexOf(saved.domain) >= 0, "Choose Yes, No or Not sure.");
    need("name", v("name").length >= 2, "Enter your name.");
    need("phone", !!phone(saved.phone), "Enter your WhatsApp number. Outside Ghana? Start with your country code, e.g. +44 7700 900123.");
    if (first) { first.focus(); return; }
    var msg = ["Hello NextPlan Technologies, I would like a quote.", "",
      "*Service:* " + cur.title + " (" + price(cur) + ")", "",
      "*Business:* " + v("biz"), "*What we do:* " + v("about"),
      "*Needed:* " + saved.when, "*Budget:* " + saved.budget, "*Domain name:* " + saved.domain, "",
      "*Name:* " + v("name"), "*WhatsApp:* " + phone(saved.phone)].join("\n");
    var link = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg);
    dlg.querySelector("#qdBubble").innerHTML = esc(msg).replace(/\*([^*\n]+)\*/g, "<b>$1</b>");
    dlg.querySelector("#qdSend").href = link;
    dlg.querySelector("#qdAgain").href = link;
    show("preview");
  });
  dlg.querySelector("#qdEdit").addEventListener("click", function () { show("form"); });
  dlg.querySelector("#qdSend").addEventListener("click", function () { setTimeout(function () { show("done"); }, 300); });

  // ---------- open the form from any service link (home page cards, /quote cards, /quote?service=x) ----------
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href*="/quote?service="], a[data-service]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var id = a.getAttribute("data-service") || (a.getAttribute("href").match(/service=([a-z]+)/) || [])[1];
    if (!byId(id)) return;
    e.preventDefault();
    open(id);
  });
  var start = (location.hash.match(/^#quote-([a-z]+)$/) || [])[1] || new URLSearchParams(location.search).get("service");
  if (start && byId(start)) {
    if (!/^#quote-/.test(location.hash)) history.replaceState(null, "", location.pathname + "#quote-" + start);
    history.replaceState(null, "", location.pathname); history.pushState({ quote: start }, "", location.pathname + "#quote-" + start);
    open(start, true);
  }
})();
