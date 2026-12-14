# SaltoCorp website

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


## Free contact forms (Web3Forms, no backend)

1. Go to https://web3forms.com, enter the email that should receive enquiries (e.g. `mail@saltocorp.com`) and confirm. You get an **access key** by email (free, 250 submissions/month).
2. In the GitHub repo: **Settings → Secrets and variables → Actions → Variables → New repository variable**
   - Name: `PUBLIC_FORM_ACCESS_KEY` · Value: the access key
   (`PUBLIC_FORM_ENDPOINT` is optional — it defaults to `https://api.web3forms.com/submit` once a key is set.)
3. Re-run the deploy (**Actions → Deploy to GitHub Pages → Run workflow**, or push any commit).

All forms (contact, career, quote wizard) then post JSON to Web3Forms and show an on-page success message. A hidden honeypot field filters most spam. Until a key is set, forms fall back to opening a prefilled email.

## Branches and checks
- Work on a feature branch and open a pull request into `qa`. `qa` is deployed to the preview site under `/qa/` (noindex).
- When qa looks right, open a pull request from `qa` into `main`. `main` is the live site.
- Checks: pull requests into `qa` run "Basic checks" (lint, type check, build, link check). Pull requests into `main` also run "Detailed checks" (dependency audit, secret scan, Lighthouse), dependency review, CodeQL and a rule that the source branch must be `qa`.
- Locally: `npm test` runs the basic checks.
