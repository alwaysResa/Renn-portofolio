# Rendra Adinata — Portfolio

Personal portfolio of **Rendra Adinata**, a software engineer and the founder of
[RESA AI](https://resa.ai.id). Built as a fast, static React site with a focus on
typography, honest content, and accessibility rather than decorative noise.

![Portfolio preview](public/og.png)

## Tech stack

- **React 19** + **TypeScript**
- **Vite 8** for dev server and static builds
- Plain CSS with design tokens (no UI framework)
- Self-hosted fonts via `@fontsource` (Instrument Serif, Instrument Sans, IBM Plex Mono)
- Deployed as static files to Vercel or Cloudflare Pages

## Features

- Editorial, responsive layout from 360px up
- Data-driven sections: projects, journey, skills, principles, socials
- Project cards with optional live/GitHub links and private labels
- Scroll-reveal animations with `IntersectionObserver` (no animation library)
- Decorative hero cursor, disabled on touch devices and with reduced motion
- Accessible: skip link, focus states, semantic landmarks, WCAG 2 A/AA clean
- Self-hosted fonts, lazy-loaded images, no third-party trackers

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # typecheck + production build into dist/
npm run preview   # serve the production build locally
npm run typecheck # tsc --noEmit
```

Node.js 20+ is recommended.

## Project structure

```
.
├── public/                  # static assets (portrait, project previews, favicon, og image)
├── src/
│   ├── components/          # sections and UI primitives
│   ├── content/             # all copy and data (edit here)
│   ├── hooks/useReveal.ts    # IntersectionObserver reveal hook
│   ├── styles/              # tokens, base reset, components
│   ├── App.tsx
│   └── main.tsx
├── index.html
└── vite.config.ts
```

## Editing content

All copy lives in `src/content/`:

| File | Controls |
|---|---|
| `site.ts` | Name, role, email, location, portrait, resume path |
| `projects.ts` | Project list, stack, links, preview image |
| `journey.ts` | Timeline entries |
| `skills.ts` | Skill groups |
| `principles.ts` | Working principles |
| `socials.ts` | Social links |

Placeholders are marked with `TODO` comments. Optional fields (links, images)
are only rendered when filled.

## Deployment

The build output is fully static (`dist/`), so any static host works.

### Vercel

1. Import the repository in Vercel; the Vite preset is detected automatically.
2. Build command `npm run build`, output directory `dist`.

### Cloudflare Pages

1. Create a Pages project and connect the repository.
2. Framework preset: Vite. Build command `npm run build`, output directory `dist`.

`public/_headers` is copied into the build and adds caching and security
headers on Cloudflare Pages.

## License

[MIT](./LICENSE) © Rendra Adinata
