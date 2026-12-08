# Stoneman Food & Beverages – Website

Official website for **Stoneman Food & Beverages Pvt. Ltd.**, a beverage & juice manufacturing unit in Bhubaneswar, Odisha.

**Stack:** React 18 · Vite 5 · Tailwind CSS 3 · Three.js (@react-three/fiber + drei) · Framer Motion · Google Apps Script (contact form)

## Run locally

```bash
npm install
cp .env.example .env      # then paste your Apps Script URL
npm run dev               # http://localhost:5173
npm run build             # production build in /dist
npm run preview           # preview the production build
```

## Contact form (Google Apps Script)

Enquiries are saved to a Google Sheet and emailed to `admin@stonemanfoodtech.com`.
Follow **`apps-script/README.md`**, then set `VITE_GAS_URL` in `.env` (locally) and in Vercel → Settings → Environment Variables.

## Deploy on Vercel

1. Push this folder to GitHub.
2. Vercel → **Add New Project** → import the repo (framework auto-detected as Vite; `vercel.json` is included).
3. Add env var `VITE_GAS_URL` → Deploy.
4. Add your domain under **Settings → Domains**.

## SEO checklist

- `index.html` – title, description, keywords, canonical, Open Graph, Twitter card, geo tags, and JSON-LD (Organization, LocalBusiness, WebSite, FAQPage).
- `public/robots.txt`, `public/sitemap.xml`, `public/site.webmanifest`.
- **Domain:** all SEO URLs use `https://www.stonemanfoodtech.com/`. If your final domain is different, find & replace it in `index.html`, `public/robots.txt` and `public/sitemap.xml`.
- After going live: verify the site in **Google Search Console**, submit `sitemap.xml`, and add the website link to your **Google Business Profile**.
- `public/og-image.jpg` (1200×630, with logo) is the WhatsApp / Facebook / LinkedIn link preview. Swap it for a photo of your unit any time (keep the same name).

## Where to edit content

| What | File |
|---|---|
| Phone, email, address, services, process, FAQs | `src/data/content.js` |
| FAQ rich results (keep in sync with content.js) | `index.html` (FAQPage JSON-LD) |
| Brand colours (from logo) | `tailwind.config.js` – forest #0B5A43, teal #00968A, leaf #4CAF7D, lime #A8C64A |
| Logos & icons | `public/logo-wordmark.png` (navbar), `public/logo-round.png` (about/footer), `public/logo-leaf.png`, `favicon.png/.ico` |
| Interactive colour-flip button | `src/components/ui.jsx` → `FlipButton` (variants: primary, light, lime) |
| 3D hero scene | `src/components/Scene3D.jsx` |
| Unit photos | Put images in `public/images/` and use them in `src/components/Unit.jsx` |

## Design

- Light, white-glow background with brand-colour blobs and a cursor-following white spotlight (`FloatingShapes.jsx`).
- Glassmorphism surfaces via `.glass`, `.glass-strong` utility classes (`src/index.css`).
- Buttons: colour fill bursts from the pointer, label rolls over in the flipped colour, magnetic pull and click ripple.

## Performance notes

Measured while scrolling the full page (same test machine, before → after):
desktop 14 → 54 fps, mobile 1.3 → 52 fps.

- **Smooth scrolling:** Lenis (`src/lib/smoothScroll.js`) for mouse/trackpad; touch devices keep native scroll. Menu links glide to sections.
- **3D scene:** lazy-loaded, pauses when the hero is off-screen or the tab is hidden, no `transmission` materials, capped pixel ratio, static contact shadow, lighter scene on mobile.
- **Background:** static and scrolls with the page; glows are radial gradients (no `filter: blur`).
- **Glass:** 12–16px blur on desktop only; phones/tablets use solid frosted white (no live blur). Floating elements never carry a backdrop blur.
- Animations respect the user's "reduce motion" setting; falls back to an SVG on devices without WebGL.
