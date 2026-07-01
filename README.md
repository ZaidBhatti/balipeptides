# Bali Peptides

A premium landing page for balipeptides.co — built with Vite + React, ready to deploy on Vercel.

## Run locally

```bash
npm install
npm run dev
```

## Deploy to Vercel

**Option A — CLI**
```bash
npm i -g vercel
vercel
```

**Option B — GitHub**
1. Push this folder to a new GitHub repo.
2. In Vercel, "Add New Project" → import the repo.
3. Framework preset: **Vite**. Build command `npm run build`, output directory `dist` (Vercel usually auto-detects both).
4. Add your domain `balipeptides.co` under Project → Settings → Domains, then point your DNS (A/CNAME) to Vercel per their instructions.

## Editing content

- `src/data.js` — all product info, prices, and the WhatsApp number live here. Change the number or any price/copy in one place.
- `src/components/` — one file per section (Hero, Catalog, Process, Reviews, Disclaimer, CTA, Footer).
- `src/App.css` / `src/index.css` — all styling and design tokens (colors, fonts) at the top of `index.css`.

## Notes on pricing

Prices were set at the higher end of what other Bali-based peptide sellers were listing at time of writing (BPC-157, Retatrutide, Semax, Selank, and a BPC-157+TB-500 blend). Worth re-checking competitor pricing periodically and updating `src/data.js`.
