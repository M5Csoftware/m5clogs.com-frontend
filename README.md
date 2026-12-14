# M5C Logistics frontend

The M5C Logistics website is built with Next.js App Router, TypeScript, React,
and Tailwind CSS. Marketing pages are rendered as static routes with shared
navigation, footer, sections, forms, and calculators.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

- `src/app/` — App Router pages and global styles
- `src/components/layout/` — announcement, navigation, footer, and contact action
- `src/components/forms/` — quote, contact, tracking, support, and calculator forms
- `src/components/pages/` — home page and reusable content-page renderer
- `src/lib/` — site settings and page content

The home page is `/`. Other pages are defined in `src/lib/page-content.ts` and
served at their matching `/<slug>` URL.

## Validation

```bash
npm run lint
npm run build
```

## Before launch

- Replace bracketed figures, operating hours, service coverage, and placeholder
  rates in `src/lib/page-content.ts` after operations confirms them.
- Review the privacy policy, terms, and refund policy with legal counsel.
- Add the confirmed WhatsApp Business number to `src/lib/site-config.ts`.
- Connect the email-draft forms to an approved CRM or form endpoint if direct
  email hand-off is not the intended workflow. The quote calculator currently
  estimates chargeable weight and a suggested route; it does not display live
  M5C prices.
