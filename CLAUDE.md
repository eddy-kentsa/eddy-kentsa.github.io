# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

MonPortfolio — static personal portfolio website built with HTML, CSS, and vanilla JavaScript. No frameworks or build tools.

## Stack

- HTML5, CSS3, vanilla JavaScript (ES6+)
- No frameworks, no bundlers, no package manager
- Static site — files are served as-is

## Design Guidelines

- Minimalist, professional aesthetic
- Premium studio look: warm off-white (light) and dark themes, Instrument Serif headings + Inter body
- Mobile-first responsive design (start with mobile styles, use `min-width` media queries for larger screens)

## Code Conventions

- **Code language:** All variable names, function names, CSS classes, IDs, file names, and comments must be in English
- **Visible content:** bilingual English / French. Static texts live in `js/i18n.js` (`data-i18n` attributes); product texts live in `data/products.json` as `{ "en": …, "fr": … }`.
- **Honesty rule:** never invent milestones, GitHub links, demo URLs or progress. Only mark a product released or live once it is verified.
- Keep CSS in external stylesheets, JS in external scripts — no inline styles or scripts
- Use semantic HTML elements (`<header>`, `<main>`, `<section>`, `<footer>`, etc.)

## File Structure

```
index.html, lab.html, product.html — pages (shared header/footer copied in each)
css/site.css        — styles of the new site
js/i18n.js          — EN/FR texts, language handling
js/site.js          — theme, menu, product rendering, filters
data/products.json  — products (bilingual)
assets/images/      — image assets
blog/ + css/style.css + js/main.js — old French blog, kept until the engineering journal replaces it
```

## Development

Open `index.html` directly in a browser or use any static file server:

```
python3 -m http.server 8000
```
