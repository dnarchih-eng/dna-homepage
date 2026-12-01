<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/1b3942e6-0e4b-4ac7-be61-d4fa2eb43eed

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Searchable project pages

- Photo records are in `src/data/project-sources.ts`. Keep photos in the same project under one `groupKey`.
- Add the group's search settings to `src/data/project-search.ts`: a stable unique `slug`, `searchTag`, `searchTitle`, `searchExpl`, and `explImage`.
- Set the public production origin in `site.config.json` (`siteUrl`). `SITE_URL` can override it for a test build; do not use a preview URL for production.
- `npm run build` generates static `/projects/<slug>/index.html` pages, `sitemap.xml`, and `robots.txt`. All project photos must exist or the build fails.
- Use `npm run preview` after building to inspect the static project pages. The Vite development server does not generate these pages.
- Project cards open the existing gallery modal. Search-enabled projects also update the address without reloading; opening that address directly loads the homepage with the same modal. Static project HTML remains available before JavaScript runs and when JavaScript is disabled.
- Search tags are included in CreativeWork structured data. They do not guarantee search visibility or ranking. No hidden keyword text or `meta keywords` tags are generated.
