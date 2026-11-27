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

- `app/<page>/page.tsx`: one folder per page; the folder name is the URL (`/about`, `/case-studies`, …).
  `app/page.tsx` is the homepage.
- `app/layout.tsx`: shared shell (fonts, animated background, header, footer). `app/template.tsx` fades
  each page in on navigation.
- `styles/globals.css`: the whole design system and every animation, organised in numbered sections.
- `components/`:
  - `SiteHeader.tsx`: navigation, animated mobile menu, hide-on-scroll, reading-progress bar.
  - `HomeHero.tsx`: rotating homepage headline (Overview / Agentic AI / Products / Talent).
  - `Motion.tsx`: scroll-reveal animations, card spotlight and tilt, hero parallax.
  - `Marquee.tsx`: infinitely scrolling strips (homepage ticker and partners).
  - `CaseStudyGrid.tsx`: animated case-study filters.
  - `EnquiryForm.tsx`: contact form; prefilled from `?service=` and `?role=` links.
  - `SiteFooter.tsx`, `BackToTop.tsx`.
- `public/assets/`: images such as the logo.
- `next.config.ts`: redirects old `.html` URLs (e.g. `/about.html`) to the new ones.
- `legacy-html/`: the original static HTML version, kept for reference. Not part of the build.

Each page sets its title and description through `export const metadata`.

All animation switches off for visitors whose device is set to reduce motion. Content is fully visible
without JavaScript; the scripts only add motion on top.

## Before launch

Content follows the supplied SEPTA Website Revamp Google Doc. AI solution statistics without evidence and
internal Academy proposal content are excluded. Blog articles and newsletter delivery were not supplied.
Roles are labeled for availability confirmation.

The contact form only downloads an enquiry locally. Connect an approved delivery endpoint (for example a
Next.js Route Handler or Server Action) before accepting live enquiries. Confirm social URLs and approve a
company privacy policy before public launch.
