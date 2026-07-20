# AGENTS.md

Guidance for AI coding agents working in this repository.

## What this is

`raduke.tech` — the institutional site for Guilherme Lopes Ferreira's one-person
software house. A single-page marketing site: Header, Hero, About, Projects,
Contact, Footer.

## Stack

- [Vite](https://vite.dev) + React 19 + TypeScript
- Tailwind CSS v4 (via `@tailwindcss/vite`, no separate config file)
- shadcn/ui-style primitives built with `class-variance-authority`, `clsx`, `tailwind-merge`
- [react-i18next](https://react.i18next.com) — PT-BR (default) / EN, language persisted in `localStorage`
- `oxlint` for linting
- Playwright is a dev dependency (for future/manual browser testing; no test suite is wired up yet)

## Commands

```bash
npm install       # install dependencies
npm run dev       # start dev server
npm run build     # tsc -b && vite build
npm run preview   # preview the production build
npm run lint      # oxlint
```

There is no test script yet. If you add tests, wire a `test` script into
`package.json` rather than inventing a different convention.

## Project structure

- `src/components` — page sections: `Header`, `Hero`, `HeroBackground`, `About`,
  `Projects`, `Contact`, `Footer`, plus the `RadukeLogo` / `RadukeSymbol` brand marks
- `src/components/ui` — shadcn-style primitives (e.g. `button.tsx`)
- `src/i18n` — i18next setup (`index.ts`) and `pt`/`en` translation dictionaries
  under `src/i18n/locales`
- `src/hooks` — `useReducedMotion`, `useViewportWidth`, `useDocumentMeta`
- `src/lib/utils.ts` — shared helpers (e.g. `cn` class-merge utility)
- `public/` — static assets (favicons, `robots.txt`, `sitemap.xml`)
- `@/*` is aliased to `src/*` (see `vite.config.ts` and `tsconfig.json`)

## Conventions

- Copy lives in `src/i18n/locales/{pt,en}.json` — never hardcode user-facing
  strings in components; add a key to both locale files.
- PT-BR is the default/source-of-truth language; keep `en.json` in sync with
  any new `pt.json` keys.
- Respect `useReducedMotion` for any animation work.
- Match the existing shadcn-style pattern (`class-variance-authority` variants)
  when adding new primitives to `src/components/ui`.
- Run `npm run lint` and `npm run build` before considering a change done —
  `build` also type-checks via `tsc -b`.

## Deployment

No CI/CD is configured yet in this repo. Confirm with the user before assuming
any deployment target or workflow.
