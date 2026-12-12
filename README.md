# Saltocorp website

Marketing site for saltocorp.com — Astro (static) + GSAP / ScrollTrigger + Lenis, canvas particle hero. All content lives in `src/data/` (`site.ts`, `terms.ts`, `posts.json`).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

## Getting enquiries (set these at build time)

Add them as repository **Variables** (Settings → Secrets and variables → Actions → Variables) — the deploy workflow passes them to the build — or in a local `.env` file.

| Variable | What it does |
| --- | --- |
| `PUBLIC_FORM_ENDPOINT` | Where forms POST JSON. Web3Forms: `https://api.web3forms.com/submit` (also set the key below). Formspree: your form URL. Without it, forms open a prefilled email. |
| `PUBLIC_FORM_ACCESS_KEY` | Web3Forms access key (public by design). |
| `PUBLIC_BOOKING_URL` | Calendly / Google Calendar booking link — enables the "Book a free call" buttons. |
| `PUBLIC_WHATSAPP` | WhatsApp number, international format without `+` (default `919354155311`). |
| `PUBLIC_GA_ID` / `PUBLIC_PLAUSIBLE_DOMAIN` | Analytics. Events tracked: `quote_click`, `quote_step`, `quote_submit`, `form_submit`, `call_click`, `whatsapp_click`, `book_call_click`. |
| `PUBLIC_GSC_VERIFICATION` | Google Search Console verification token. |

## Content you should add
- `testimonials` and `caseStudies` in `src/data/site.ts` — the sections appear automatically once they contain real entries.
- `packages[].price` (e.g. `'From ₹40,000'`) to show prices on the package cards.

## Go live on saltocorp.com
Add the domain in Settings → Pages → Custom domain and point DNS to GitHub Pages, then set repository variables `SITE_URL=https://saltocorp.com` and `BASE_PATH=/`. Submit `/sitemap-index.xml` in Search Console.
