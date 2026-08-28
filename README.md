# Portfolio — Bhabani Shankar Meher

Personal portfolio site for Bhabani Shankar Meher, Senior Full-Stack Engineer. Built with Next.js (App Router), React, and TypeScript, with a Resend-backed contact form and Next.js-generated Open Graph images.

## Stack

- [Next.js 16](https://nextjs.org) (App Router)
- React 19 + TypeScript
- CSS Modules for component styling, a shared token-based design system in `src/styles/globals.css`
- [Resend](https://resend.com) for contact form email delivery
- [Vitest](https://vitest.dev) + React Testing Library for tests

## Getting Started

```bash
npm install
cp .env.example .env.local   # then fill in RESEND_API_KEY
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Environment Variables

See `.env.example` for the full list.

| Variable               | Required | Description                                                              |
| ----------------------- | -------- | ------------------------------------------------------------------------- |
| `RESEND_API_KEY`        | Yes      | API key from [resend.com](https://resend.com), used to send contact form emails. |
| `CONTACT_TO_EMAIL`      | No       | Inbox that receives contact form submissions. Defaults to the site owner's email. |
| `NEXT_PUBLIC_SITE_URL`  | No       | Public base URL used in metadata, sitemap, robots.txt, and JSON-LD. Defaults to `https://bsmdev.in`. |

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run start` — run the production build
- `npm run lint` — run ESLint
- `npm run test` — run the Vitest test suite

## Project Structure

- `src/data/portfolio.ts` — single source of truth for all site content (bio, experience, projects, skills, education)
- `src/app/*` — App Router pages, each with a colocated `.module.css`
- `src/components/` — shared layout components (Navbar, Footer, JSON-LD)
- `src/app/api/contact/route.ts` — contact form email handler
- `src/app/opengraph-image.tsx` / `twitter-image.tsx` — dynamically generated social share images

## Deployment

Deploys cleanly to [Vercel](https://vercel.com). Set `RESEND_API_KEY` (and optionally `CONTACT_TO_EMAIL`, `NEXT_PUBLIC_SITE_URL`) in the project's environment variables before deploying.
