# Stoneman SEO deployment and verification

## Before publishing
- Confirm legal company name, phone, email, address, manufacturing site, service capabilities and founding date with company management. The supplied coordinates and price range were removed from structured data because they are not independently verified.
- Do not claim Odisha’s No. 1 company unless there is current, credible evidence (award or market-share study with date, category and methodology). The goal is ranking first, not asserting an unverified ranking.
- Update the static homepage and static service pages whenever the matching React content changes. Add actual facility photos with descriptive alt text and real project case studies when available.

## Build and deploy
1. Run `npm ci`, then `npm run build`, then `npm run preview`. Check all seven URLs, mobile layout, navigation and enquiry form. The environment variable `VITE_GAS_URL` must retain the original deployed value (see `.env.example`).
2. Deploy on Vercel with Vite framework and output directory `dist`. Confirm `www.stonemanfoodtech.com` is the primary domain and configure the apex domain to redirect permanently to it in Vercel's domain settings. HTTPS must be enabled.
3. Confirm each sitemap URL returns HTTP 200 with its own HTML and canonical, robots.txt and sitemap.xml return 200, and a nonexistent URL returns 404. The site uses hash navigation, so the old blanket SPA rewrite is removed.
4. Verify in [Google Search Console](https://search.google.com/search-console/) using a domain property (DNS TXT record), submit `https://www.stonemanfoodtech.com/sitemap.xml`, and request indexing for the home and six service URLs using URL Inspection. Check live rendered HTML and indexing status.
5. Run [Rich Results Test](https://search.google.com/test/rich-results) for supported types and [Schema Markup Validator](https://validator.schema.org/) for general schema. Commercial FAQ rich results are not expected. Run [PageSpeed Insights](https://pagespeed.web.dev/) on mobile and desktop.

## Build local authority
- Claim/verify the eligible [Google Business Profile](https://www.google.com/business/) using the real company name, accurate category and actual location. Keep address, phone and website consistent with site and business directories. Add authentic facility photographs, hours, services and actual customer reviews; do not buy reviews or add ranking keywords to the business name.
- Publish useful proof of manufacturing: verified certifications/licenses (where applicable), real facility photos, production capabilities and genuine customer case studies with consent. Build relevant links from partners and industry associations; avoid paid link schemes.
- Track Google Search Console impressions, clicks, queries and average position for beverage manufacturer Odisha, food technology company Odisha, contract manufacturing Odisha and similar queries. Assess both organic and local map visibility; rankings vary by location and searcher.
- The added pages are service-specific rather than duplicate city doorway pages. Maintain and expand them with genuine product specifications, typical order requirements, process details and evidence as available. No guaranteed #1 position or time frame.

Google guidance: https://developers.google.com/search/docs/fundamentals/seo-starter-guide and https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
