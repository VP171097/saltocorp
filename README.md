# Saltocorp website

Rebuilt marketing site for saltocorp.com — Astro (static) + GSAP / ScrollTrigger + Lenis smooth scroll, with a canvas particle hero. All content lives in `src/data/`.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

Contact/career forms: set `PUBLIC_FORM_ENDPOINT` (e.g. a Formspree URL) at build time to POST submissions as JSON; without it the forms open a prefilled email to mail@saltocorp.com.

URLs match the original WordPress site (`/web-design/`, `/virtual-reality/`, `/career-saltocorp/`, …) plus the new `/data-engineering/`.
