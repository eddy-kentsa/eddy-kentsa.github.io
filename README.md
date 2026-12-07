# Eddy Kentsa — Portfolio & AI Product Lab

Live: https://eddy-kentsa.github.io

Personal portfolio (English / French) and catalog of the **AI Product Lab**, an independent lab where I build AI products to understand, from the inside, what I deploy in organizations.

- `index.html` — home: positioning, selected work, lab preview, about, contact
- `lab.html` — the 12 lab products, with status filters
- `product.html?id=…` — one page per product (case study, milestones, skills, links)
- `data/products.json` — single source of truth for products (bilingual)

Static site: HTML, CSS and vanilla JavaScript. No framework, no build step. Deployed by GitHub Actions to GitHub Pages.

```bash
python3 -m http.server 8000
```

Built with Claude Code.
