# Phạm Hải Phúc — Portfolio

Personal portfolio built with **React 19 + Vite + TypeScript + Tailwind CSS v4 + Framer Motion**, designed as an audio-app inspired dark interface using tokens from `DESIGN.md`.

## Quick Start

```bash
npm install
npm run dev
```

## Updating Your Content

All portfolio data lives in `src/data/` with built-in bilingual (`vi` / `en`) support:

- `src/data/profile.ts` — Name, bio, Now Playing status, email, CV paths, GitHub & LinkedIn links.
- `src/data/projects.ts` — Project list (currently 3 placeholder projects). Sidebar, Home, Projects page, and Now Playing bar automatically adapt to the number of items in this file.
- `src/data/skills.ts` — Skill genres and technology chips.
- `src/data/experience.ts` — Work experience timeline.
- `src/data/ui.ts` — Bilingual UI labels.

### Assets to Drop Into `public/`

- `public/images/avatar.webp` — Square portrait (then uncomment `avatar` in `src/data/profile.ts`).
- `public/images/projects/<slug>.webp` — Square `1:1` project cover art.
- `public/cv/Pham-Hai-Phuc-CV-VI.pdf` & `Pham-Hai-Phuc-CV-EN.pdf` — Resume PDFs.
- `public/og-image.png` (optional) — 1200×630 PNG if you want to replace `public/og-image.svg`.

## Build & Deploy (Vercel)

```bash
npm run lint
npm run build
```

`vercel.json` is pre-configured with SPA rewrites and immutable asset caching for `portfolio.phamhaiphuc.id.vn`.
Optional contact form backend: copy `.env.example` to `.env` and set `VITE_CONTACT_ENDPOINT` (Formspree/Web3Forms). Without it, the form falls back cleanly to `mailto:`.
