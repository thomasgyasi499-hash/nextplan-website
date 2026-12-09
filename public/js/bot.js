/* NextPlan Technologies - "Thomas", the website's virtual assistant.
   Runs entirely in the browser: no AI service, no server, no cost.
   It understands spelling mistakes and different ways of asking, remembers which service
   the visitor is talking about, and hands serious enquiries to WhatsApp with a summary.
   All answers below use only facts published on the website. Edit them here. */
(function () {
  "use strict";
  var P = document.getElementById("bot"), O = document.getElementById("botOpen");
  if (!P || !O) return;
  var M = document.getElementById("botM"), I = document.getElementById("botI"), F = document.getElementById("botF");
  var ST = document.getElementById("botStatus");
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var WA = "233202231072";

  // ---------- services (facts from the Services section) ----------
  var SV = {
    web: { name: "Business website", price: "from GH₵2,500",
      text: "A professional business website that presents your business, services and contact details online.\n• Home, services, about and contact pages\n• Works on phones, tablets and computers\n• Your logo, colours and WhatsApp button\n• Published online with a web address" },
    shop: { name: "Online shop", price: "from GH₵4,500",
      text: "An online shop where customers can buy from you.\n• Product pages with prices and photos\n• MoMo and card checkout\n• Orders and delivery tracking\n• Order alerts on WhatsApp\n\nYou can see a live example: the 4-U Mall shop we built (4-umall.store)." },
    mgmt: { name: "Management system", price: "GH₵3,000 – GH₵6,000",
      text: "An online system that replaces paper records for schools, shops, offices and training centres.\n• Registration and customer records\n• Payments, balances and receipts\n• Staff logins with different access\n• Printable reports" },
    inv: { name: "Inventory & sales system", price: "GH₵3,000 – GH₵6,000",
      text: "Stock, sales and reporting for shops, distributors and field sales teams.\n• Products, purchases and stock levels\n• Sales, receipts and credit customers\n• Low stock warnings\n• Daily and monthly sales reports" },
    custom: { name: "Custom software", price: "from GH₵3,000",
      text: "Software built around the way your business works.\n• Booking and appointment pages\n• Quotation and price tools\n• Record books and trackers\n• Anything you describe to us" }
  };
  var SVK = {
    web: ["website", "webpage", "site", "web", "page", "portfolio site", "company site", "landing"],
    shop: ["shop", "store", "ecommerce", "sell", "selling", "products", "online shop", "boutique", "checkout", "cart", "market"],
    mgmt: ["management", "school", "students", "records", "academy", "college", "hospital", "clinic", "offices", "church", "hotel", "training", "admission", "fees"],
    inv: ["inventory", "stock", "sales", "warehouse", "distributor", "pos", "invoice", "receipt", "accounting", "supermarket", "pharmacy", "field sales"],
    custom: ["custom", "booking", "appointment", "reservation", "tracker", "quotation", "software", "tool", "system"]
  };

  // ---------- general answers ----------
  var A = {
    hello: "Hello, and welcome to NextPlan Technologies! 👋 I'm Thomas, the virtual assistant. How may I help you today? You can ask about our services, prices, or how to start a project.",
    howareyou: "I'm doing well, thank you for asking! 😊 How may I help you today? I can tell you about our services, prices, timelines and how to start a project.",
    fine: "Glad to hear that! How may I help you today? I can tell you about our services, prices, timelines and how to start a project.",
    meet: "Nice to meet you too! How may I help you today?",
    okay: "Alright! Is there anything else I can help you with? When you're ready, our team is available on WhatsApp to discuss your project.",
    thanks: "You're welcome! If you need anything else, I'm happy to help. When you're ready to start a project, our team is available on WhatsApp.",
    bye: "Thank you for visiting NextPlan Technologies. Have a great day! 👋",
    services: "We build five things:\n• Business websites (from GH₵2,500)\n• Online shops (from GH₵4,500)\n• Management systems (GH₵3,000 – 6,000)\n• Inventory & sales systems (GH₵3,000 – 6,000)\n• Custom software (from GH₵3,000)\n\nWhich one are you interested in?",
    price: "Our starting prices:\n• Business website: from GH₵2,500\n• Online shop: from GH₵4,500\n• Management system: GH₵3,000 – 6,000\n• Inventory & sales system: GH₵3,000 – 6,000\n• Custom software: from GH₵3,000\n\nThe final price depends on what you need. We confirm the price with you before any work starts.",
    order: "Starting is easy:\n1. Tell us about your business and what you need\n2. We ask a few questions and send a clear price and timeline\n3. We design and build, and share progress with you\n4. We launch it and show you how to use it\n\nTap the button below to start on WhatsApp, or use Request a quote on this page.",
    time: "It depends on the size of the work. A small website is quicker than a full management system. We give you the timeline together with the price, before any work starts.",
    work: "Here's some of our live work:\n• 4-U Mall online shop (4-umall.store)\n• Gracious Pearl Driving Academy website (graciouspearldrivingacademy.com)\n• Gracious Pearl management system\n• New Trend Global inventory and field sales systems\n\nScroll to the Our work section to see screenshots.",
    devices: "Yes. Everything we build works on phones, tablets and computers.",
    momo: "Yes. We can add Mobile Money and card payments to your website or online shop, like the 4-U Mall shop we built.",
    contact: "You can reach our team here:\n• WhatsApp: +233 20 223 1072\n• Call: +233 20 223 1072 or +233 54 747 3696\n\nWe're based in Ghana and work with clients worldwide.",
    location: "We're based in Ghana and work with clients all over Ghana and abroad, online. Everything can be done over WhatsApp, so you don't need to visit an office.",
    abroad: "Yes, we work with clients outside Ghana. Prices on this page are in Ghana cedis; send your request on WhatsApp with your country code and we'll confirm the price with you.",
    support: "Yes. After your website or system is live, we stay available for questions, changes and new features. Support for your project is agreed on WhatsApp.",
    domain: "Your website is published online with its own web address. If you already have a domain name, tell us. If not, we'll advise you on getting one when we discuss your project.",
    payment: "Payment terms are agreed together with the price, before any work starts. Ask our team on WhatsApp and they'll explain how it works for your project.",
    discount: "Our prices are agreed with you before work starts, based on what you need. Tell us your budget on WhatsApp and we'll suggest what fits.",
    who: "NextPlan Technologies is a software company based in Ghana, serving clients worldwide. We build websites, online shops and business systems for schools, shops, distributors and other businesses.",
    bot: "I'm Thomas, NextPlan's virtual assistant. I'm an automatic assistant, not a person, so I answer common questions instantly. For anything personal or detailed, our team replies on WhatsApp.",
    human: "Sure. Tap the button below to chat with our team on WhatsApp. Your question will already be written for you.",
    mobileapp: "Our websites and systems work on phones, and many can be installed on the phone's home screen like an app. If you need an app in the Play Store or App Store, tell us on WhatsApp what you need and we'll advise you."
  };

  // ---------- understanding ----------
  // word fixes: common spellings, short forms and Ghanaian phrasing
  var FIX = { hw: "how", hiw: "how", hwo: "how", wat: "what", wht: "what", wats: "whats", pls: "please", plz: "please", u: "you", ur: "your", r: "are", wanna: "want", gonna: "going",
    prise: "price", prize: "price", pric: "price", cst: "cost", amt: "amount", cedis: "cedi", ghs: "cedi", gh: "cedi",
    websit: "website", wesite: "website", webiste: "website", websight: "website", webside: "website", sites: "site", websites: "website",
    shp: "shop", stor: "store", systm: "system", sytem: "system", sistem: "system", systems: "system",
    whatsap: "whatsapp", watsapp: "whatsapp", whatapp: "whatsapp", wassap: "whatsapp", watsap: "whatsapp", wa: "whatsapp",
    mobilemoney: "momo", "e-commerce": "ecommerce", thx: "thanks", tnx: "thanks", tanks: "thanks", tnks: "thanks", thank: "thanks", thankyou: "thanks",
    chale: "", charley: "", chaley: "", oo: "", o: "", eii: "", ei: "", abeg: "please", boss: "", bro: "", sis: "", sir: "", madam: "", please: "" };

  // intents: [name, keywords (single words or phrases), weight]
  var INT = [
    ["hello", ["hi", "hello", "hey", "good morning", "good afternoon", "good evening", "greetings", "morning", "afternoon", "evening", "howdy"], 1],
    ["thanks", ["thanks", "appreciate", "grateful"], 2],
    ["okay", ["ok", "okay", "great", "nice", "cool", "noted", "alright", "fine", "perfect", "good", "understood", "sure"], 1],
    ["bye", ["bye", "goodbye", "see you", "later", "good night"], 1],
    ["howareyou", ["how are you", "how are you doing", "how is it going", "hows it going", "how is your day", "hows your day", "how far", "whats up", "how do you do", "how have you been"], 3],
    ["fine", ["im fine", "i am fine", "im good", "i am good", "im okay", "i am okay", "doing well", "im well", "i am well", "fine and you", "good and you"], 3],
    ["meet", ["nice to meet you", "pleased to meet you", "glad to meet you"], 3],
    ["price", ["price", "cost", "how much", "charge", "amount", "cedi", "fee", "fees", "cheap", "expensive", "afford", "budget", "quote", "estimate", "rate", "pay you"], 3],
    ["time", ["how long", "time", "days", "weeks", "duration", "ready", "deadline", "fast", "quick", "urgent", "when will", "finish"], 2],
    ["order", ["order", "start", "begin", "hire", "get started", "proceed", "interested", "need", "want", "request", "book you", "work with you", "project", "build me", "make me", "create"], 1],
    ["work", ["your work", "past work", "portfolio", "example", "examples", "sample", "samples", "projects", "done before", "show me", "your clients", "experience", "demo"], 3],
    ["devices", ["phone", "mobile friendly", "tablet", "android", "iphone", "responsive", "laptop", "computer"], 2],
    ["momo", ["momo", "card payment", "paystack", "online payment", "accept payment", "payments", "visa", "mastercard"], 3],
    ["contact", ["contact", "call", "number", "phone number", "whatsapp", "reach", "email", "talk"], 2],
    ["location", ["where are you", "where is your", "location", "located", "address", "your office", "visit you", "come to you"], 3],
    ["abroad", ["outside ghana", "abroad", "usa", "uk", "nigeria", "international", "dollars", "dollar", "usd", "foreign", "country", "overseas"], 3],
    ["support", ["support", "maintain", "maintenance", "after launch", "update", "updates", "changes", "fix", "help after"], 2],
    ["domain", ["domain", "hosting", "host", "web address", "dot com", ".com", "url", "server"], 3],
    ["payment", ["deposit", "installment", "instalment", "pay half", "part payment", "pay first", "payment plan", "upfront", "advance"], 4],
    ["discount", ["discount", "reduce", "lower", "negotiate", "cheaper", "promo", "special offer", "too much", "best price"], 4],
    ["who", ["who are you", "about you", "your company", "what is nextplan", "about nextplan", "your business", "owner"], 2],
    ["bot", ["are you a bot", "are you human", "are you a human", "are you real", "are you a real", "is this a bot", "robot", "bot", "ai", "your name", "who am i talking", "are you thomas", "automatic"], 5],
    ["human", ["human", "person", "agent", "speak to", "talk to someone", "customer care", "representative", "team"], 4],
    ["mobileapp", ["play store", "app store", "mobile app", "android app", "ios app", "apk", "app", "apps", "application"], 5],
    ["services", ["services", "service", "offer", "do you do", "what do you", "what can you", "build", "make", "develop"], 1]
  ];

  function norm(s) {
    s = (" " + s.toLowerCase() + " ").replace(/[’']/g, "").replace(/e-commerce/g, "ecommerce").replace(/mobile money/g, "momo").replace(/web site/g, "website");
    s = s.replace(/[^a-z0-9₵.\s]/g, " ");
    return s.split(/\s+/).filter(Boolean).map(function (w) { return FIX.hasOwnProperty(w) ? FIX[w] : w; }).filter(Boolean).join(" ");
  }
  function lev(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 9;
    var d = [], i, j;
    for (i = 0; i <= a.length; i++) d[i] = [i];
    for (j = 0; j <= b.length; j++) d[0][j] = j;
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }
  function has(text, words, kw) {
    if (kw.indexOf(" ") > -1) return (" " + text + " ").indexOf(" " + kw + " ") > -1;
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      if (w === kw) return true;
      if (kw.length >= 5 && w.length >= 4 && lev(w, kw) <= (kw.length >= 9 ? 2 : 1)) return true;
    }
    return false;
  }
  function score(text, words, list) { var n = 0; list.forEach(function (k) { if (has(text, words, k)) n++; }); return n; }

  function understand(q) {
    var t = norm(q), w = t.split(" "), best = null, bs = 0, svc = null, ss = 0, k;
    for (k in SVK) { var s = score(t, w, SVK[k]); if (s > ss) { ss = s; svc = k; } }
    INT.forEach(function (it) {
      // greetings and "ok/thanks" only count in short messages ("hi", "ok thanks")
      if (["hello", "thanks", "okay", "bye", "howareyou", "fine", "meet"].indexOf(it[0]) > -1 && w.length > 7) return;
      var s = score(t, w, it[1]) * it[2]; if (s > bs) { bs = s; best = it[0]; }
    });
    return { intent: best, svc: svc, words: w.length };
  }

  // ---------- conversation ----------
  var ctx = { svc: null };
  function waLink(q) {
    var m = "Hello NextPlan Technologies.";
    if (ctx.svc) m += " I'm interested in: " + SV[ctx.svc].name + ".";
    if (q) m += " My question: " + q;
    return "https://wa.me/" + WA + "?text=" + encodeURIComponent(m);
  }
  function scroll() { M.scrollTop = M.scrollHeight; }
  function bubble(cls) { var d = document.createElement("div"); d.className = "msg " + cls; M.appendChild(d); scroll(); return d; }
  function say(t) { var d = bubble("b"); d.textContent = t; scroll(); return d; }
  function waBtn(q, label) {
    var a = document.createElement("a"); a.className = "bot-wa"; a.href = waLink(q); a.target = "_blank"; a.rel = "noopener";
    a.textContent = label || "Chat with our team on WhatsApp"; M.appendChild(a); scroll();
  }
  function chips(list) {
    var old = M.querySelector(".chips:last-child"); if (old) old.remove();
    var d = document.createElement("div"); d.className = "chips";
    list.forEach(function (x) {
      var b = document.createElement("button"); b.type = "button"; b.textContent = x;
      b.addEventListener("click", function () { d.remove(); send(x); });
      d.appendChild(b);
    });
    M.appendChild(d); scroll();
  }
  var START = ["What do you offer?", "How much is a website?", "I need an online shop", "Show me your work", "How do I start?"];

  function reply(q) {
    var u = understand(q), it = u.intent;
    if (u.svc) ctx.svc = u.svc;
    var S = ctx.svc && SV[ctx.svc], out = [], wa = false, next = null;

    if (it === "mobileapp") { out.push(A.mobileapp); wa = true; }
    else if (u.svc && (!it || it === "services" || it === "order" || it === "hello")) {
      // "I want a school system", "do you build websites?"
      out.push(SV[u.svc].text + "\n\nPrice: " + SV[u.svc].price + ". The final price depends on what you need.");
      next = ["How long does it take?", "Can I pay with MoMo?", "Start my project"];
      if (it === "order") { out.push("Great choice! Tap below to tell our team about your business. They'll reply with a clear price and timeline."); wa = true; }
    }
    else if (u.svc && (it === "momo" || it === "devices" || it === "time")) {
      // "I sell shoes in Kumasi, can you build a shop with MoMo?"
      out.push(A[it]);
      out.push(SV[u.svc].name + ": " + SV[u.svc].price + ".\n" + SV[u.svc].text.split("\n").slice(1).join("\n"));
      next = ["How much exactly?", "Start my project"]; wa = true;
    }
    else if (it === "price") {
      if (S) { out.push(S.name + ": " + S.price + ".\n\nThe final price depends on what you need, and we confirm it with you before any work starts."); next = ["What's included?", "How long does it take?", "Start my project"]; }
      else { out.push(A.price); next = ["Business website", "Online shop", "Management system"]; }
      wa = true;
    }
    else if (it === "order") { out.push(S ? "Great! Let's start your " + S.name.toLowerCase() + ". Tap below and tell our team about your business. They'll reply with a clear price and timeline before any work starts." : A.order); wa = true; }
    else if (it && A[it]) {
      out.push(A[it]);
      if (["contact", "human", "abroad", "discount", "payment", "support", "domain", "thanks", "okay"].indexOf(it) > -1) wa = true;
      if (["hello", "services", "howareyou", "fine", "meet"].indexOf(it) > -1) next = START;
      if (it === "work") next = ["I need an online shop", "I need a website", "How much?"];
      if (it === "momo") next = ["I need an online shop", "How much?"];
    }
    else if (/what.?s included|included|features|what do i get|details/.test(norm(q)) && S) { out.push(S.text); next = ["How much?", "Start my project"]; }
    else {
      out.push("Thank you for your message. I may not have the right answer to that, but I can help with our services, pricing, timelines and how to get started. For anything else, our team will be glad to assist you personally on WhatsApp.");
      wa = true; next = START;
    }
    return { text: out, wa: wa, next: next };
  }

  var busy = false;
  function typing(on) {
    if (ST) ST.textContent = on ? "typing…" : "Online · replies instantly";
    if (!on) { var t = M.querySelector(".msg.typing"); if (t) t.remove(); return; }
    var d = bubble("b typing"); d.setAttribute("aria-label", "Thomas is typing");
    for (var i = 0; i < 3; i++) d.appendChild(document.createElement("i"));
  }
  function send(q) {
    q = q.trim().slice(0, 300); if (!q || busy) return;
    Array.prototype.forEach.call(M.querySelectorAll(".chips"), function (c) { c.remove(); });
    var d = bubble("u"); d.textContent = q;
    busy = true;
    var r = reply(q), i = 0;
    (function step() {
      if (i >= r.text.length) {
        if (r.wa) waBtn(q);
        if (r.next) chips(r.next);
        busy = false; return;
      }
      typing(true);
      var len = r.text[i].length, wait = reduce ? 300 : Math.min(700 + len * 9, 2200);
      setTimeout(function () { typing(false); say(r.text[i]); i++; setTimeout(step, 250); }, wait);
    })();
  }

  // ---------- open / close ----------
  var started = false;
  function open() {
    P.classList.add("open"); P.setAttribute("aria-hidden", "false"); O.hidden = true; O.setAttribute("aria-expanded", "true");
    if (!started) {
      started = true; busy = true; typing(true);
      setTimeout(function () {
        typing(false);
        say("Hi, I'm Thomas, NextPlan's virtual assistant 👋\nI can answer questions about our services, prices and how to start a project. Our team is also on WhatsApp for anything personal.");
        chips(START); busy = false;
      }, reduce ? 200 : 900);
    }
    I.focus();
  }
  function close() { P.classList.remove("open"); P.setAttribute("aria-hidden", "true"); O.hidden = false; O.setAttribute("aria-expanded", "false"); O.focus(); }
  O.addEventListener("click", open);
  document.getElementById("botClose").addEventListener("click", close);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && P.classList.contains("open")) close(); });
  F.addEventListener("submit", function (e) { e.preventDefault(); var q = I.value; I.value = ""; send(q); });

  // for testing: window.__npBot.reply("question")
  window.__npBot = { reply: reply, understand: understand, reset: function () { ctx = { svc: null }; } };
})();
