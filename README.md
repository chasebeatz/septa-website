# Septa website

A Next.js (App Router, TypeScript) site. Every page is prerendered as static HTML.

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
```

## Structure

- `app/(site)/<page>/page.tsx` — one folder per page; the folder name is the URL (`/about`, `/case-studies`, …).
- `app/(home)/page.tsx` — the homepage. It has its own root layout because `home.css` restyles global
  elements (body, header, nav) and must not leak onto other pages.
- `components/` — shared header, footer, and the interactive pieces:
  - `SiteHeader.tsx` — navigation, mobile menu, and current-page highlighting.
  - `CaseStudyGrid.tsx` — case study category filters.
  - `EnquiryForm.tsx` — contact form; prefilled from `?service=` and `?role=` links.
- `styles/` — `styles.css` (responsive styles), `home.css` (homepage design), `contrast.css`
  (color, accessibility, and layout refinements; loads last).
- `public/assets/` — images such as the logo.
- `next.config.ts` — redirects old `.html` URLs (e.g. `/about.html`) to the new ones.
- `legacy-html/` — the original static HTML version, kept for reference. It is not part of the build
  and can be deleted.

Each page sets its title and description through `export const metadata`.

## Before launch

Content follows the supplied SEPTA Website Revamp Google Doc. AI solution statistics without evidence and
internal Academy proposal content are excluded. Blog articles and newsletter delivery were not supplied.
Roles are labeled for availability confirmation.

The contact form only downloads an enquiry locally. Connect an approved delivery endpoint (for example a
Next.js Route Handler or Server Action) before accepting live enquiries. Confirm social URLs and approve a
company privacy policy before public launch.
