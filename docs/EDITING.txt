NextPlan Technologies website (v21)
Live address: https://nextplan-technologies-website.web.app

Deploy (inside this folder)
  firebase deploy --only hosting

Quote form
  Tapping a service (home page or /quote) opens a short form:
  business name, what the business does, when needed, budget, domain name, your name, WhatsApp number.
  The request is sent to WhatsApp +233 20 223 1072. Any country's number is accepted (with country code).

Change prices, budget options or the WhatsApp number
  1. public/js/quote.js - the list at the top (quote form and /quote page).
  2. public/index.html  - the price line on each service card, the FAQ answer and the business details
                          block (application/ld+json) at the top.
  3. public/js/main.js  - the "price" answer of the Ask-a-question assistant.
  Save, then deploy.

Files
  public/index.html     home page
  public/quote.html     request-a-quote page
  public/404.html       page-not-found (styles in css/404.css)
  public/css/site.css   all styles
  public/js/main.js     menu, header, scroll effects, assistant, footer year
  public/js/quote.js    quote form and WhatsApp message
  public/fonts/         self-hosted Inter and Plus Jakarta Sans (SIL Open Font License)
  public/img/, work/    photos and portfolio screenshots (.webp with .jpg fallback)
  public/sitemap.xml    list of pages for Google; robots.txt points to it
  firebase.json         hosting settings and security headers

Security policy (Content-Security-Policy in firebase.json)
  The site only runs scripts and styles from its own files. Do not paste <script> or style="..." into
  the HTML: the browser will block them. The one inline script (the intro animation at the top of
  index.html) is allowed by its sha256 hash. If you ever edit that script, the hash in firebase.json
  must be updated, or the intro will be blocked (the page still works, the intro just won't play).

If you connect your own domain later
  Replace https://nextplan-technologies-website.web.app in index.html, quote.html, sitemap.xml and
  robots.txt with the new address.
