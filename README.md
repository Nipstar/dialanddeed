# Dial & Deed site

Static site. Deploy this folder as-is to Cloudflare Pages or Vercel. Preview locally with `python3 -m http.server` (root-relative links need a server, not file://).

Files: index.html, privacy.html, terms.html, 404.html, style.css, site.js, robots.txt, sitemap.xml, llms.txt, favicon.svg, og-image.jpg, _headers (Cloudflare Pages/Netlify only), images/.

## Visible [CONFIRM] placeholders to resolve

- index.html: set-up time line, FAQ (AI disclosure wording, set-up time, contract, data/recordings), founder photos, company legal line, Cal.com link (CAL_LINK) and embed.
- privacy.html and terms.html: company name, number, registered office, ICO number, retention periods, demo-line recording wording, contract term and notice, billing terms, price-change and terms-change notice, liability cap, order acceptance. Both pages carry a banner saying they need solicitor review.
- images/CREDITS.md: source or generator for each image (AI images approved, brief relaxed).

## Not in the JSON-LD yet (add once confirmed)

Organization `sameAs` (social profiles), `founder`, full registered `address`.

## Image cache busting

Image URLs in the HTML carry `?v=20261209` (and the og-image meta tags). When you replace an image file under the same name, change that token everywhere so browsers fetch the new file: `sed -i '' 's/?v=20261209/?v=NEWVALUE/g' index.html privacy.html terms.html`. JSON-LD image URLs are left unversioned on purpose.

## CSS cache busting

`style.css` is cached for a day (see `_headers`), so its link in every HTML page carries `?v=YYYYMMDD`. Bump that token whenever you change the stylesheet.
