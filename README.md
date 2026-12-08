# NextPlan Technologies — company website

The website of **NextPlan Technologies**, a software company in Ghana that builds business websites, online shops, management systems, inventory and sales systems, and custom software for clients in Ghana and abroad.

**Live site:** https://nextplan-technologies-website.web.app

<p>
  <img src="docs/home-desktop.jpg" alt="NextPlan Technologies home page on a computer" width="640">
  &nbsp;
  <img src="docs/home-phone.jpg" alt="NextPlan Technologies home page on a phone" width="180">
</p>

## Features

- **Quote form that sends to WhatsApp.** A visitor picks a service and answers a few short questions (business, timeline, budget, domain, name, number). WhatsApp then opens with the request already written. The form checks every field and accepts phone numbers from any country.
- **Five services with starting prices** in Ghana cedis (GH₵), plus a separate `/quote` page.
- **Portfolio** of real client projects: the 4-U Mall online shop, the Gracious Pearl Driving Academy website and management system, and the New Trend Global inventory and field sales systems.
- **Thomas, the chat assistant.** A virtual assistant that runs entirely in the browser, with no AI service or server. It understands spelling mistakes and everyday phrasing ("hw much 4 websit", "chale how much for website"), remembers which service the visitor is asking about, shows a typing indicator, and hands serious enquiries to WhatsApp with a summary of the request. It always says it is a virtual assistant.
- **Responsive.** Tested at 20 screen widths from 320 px to 2560 px, in light and dark mode.

![Services section with prices](docs/services-desktop.jpg)

## Built with

Plain **HTML, CSS and JavaScript**, with no framework and no build step, hosted on **Firebase Hosting**.

| Area | What was done |
|---|---|
| Security | Strict Content-Security-Policy (no inline scripts except one hash-pinned intro script), X-Frame-Options, HSTS, Permissions-Policy and Cross-Origin-Opener-Policy, all set in `firebase.json`. The assistant builds its answers with `textContent`, never `innerHTML`. |
| Performance | Self-hosted variable fonts with preload, and a 2 KB subset for the cedi sign (₵). WebP images with `srcset` and JPEG fallback. Long cache times for fonts and images. Page weight is 187 KB on a phone. |
| Accessibility | WCAG 2.1 AA contrast, skip link, visible focus outlines, labelled dialog, keyboard support (Escape closes the menu, chat and form), and reduced-motion support. |
| SEO | Canonical links, Open Graph and X cards, JSON-LD structured data (ProfessionalService, WebSite, FAQPage), `sitemap.xml` and `robots.txt`. |

## Test results

| Check | Result |
|---|---|
| Lighthouse, phone (performance / accessibility / best practices / SEO) | 99 / 100 / 100 / 100 |
| Lighthouse, desktop | 100 / 100 / 100 / 100 |
| axe-core accessibility audit, light and dark mode | 0 violations |
| End-to-end checks (Playwright): forms, validation, WhatsApp links, menu, FAQ, assistant | 120 / 120 passed |

The tests ran on the Firebase Hosting emulator with the real security headers. The full audit is in [`docs/AUDIT-REPORT.txt`](docs/AUDIT-REPORT.txt).

## Project structure

```
public/
  index.html        home page
  quote.html        request-a-quote page
  404.html          page not found
  css/site.css      all styles (light and dark mode)
  js/main.js        menu, header, scroll effects
  js/bot.js         Thomas, the chat assistant
  js/quote.js       quote form and WhatsApp message
  fonts/            self-hosted Inter and Plus Jakarta Sans
  img/, work/       photos and portfolio screenshots
firebase.json       hosting settings and security headers
```

## Run locally and deploy

```bash
# preview with the real headers (needs the Firebase CLI)
firebase emulators:start --only hosting

# publish
firebase deploy --only hosting
```

Notes on where to change prices, numbers and other content are in [`docs/EDITING.txt`](docs/EDITING.txt).

## Contact

WhatsApp: +233 20 223 1072 · Call: +233 20 223 1072 or +233 54 747 3696

© NextPlan Technologies. All rights reserved. The fonts are under the SIL Open Font License.
