# raduke.tech

Institutional site for raduke.tech, the one-person software house of Guilherme Lopes Ferreira.

## Stack

- [Vite](https://vite.dev) + React + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- shadcn/ui-style primitives (`class-variance-authority`, `clsx`, `tailwind-merge`)
- [react-i18next](https://react.i18next.com) for PT-BR (default) / EN, persisted in `localStorage`

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Project structure

- `src/components` — page sections (Header, Hero, About, Projects, Contact, Footer) and the `RadukeLogo`/`RadukeSymbol` brand marks
- `src/components/ui` — shadcn-style primitives
- `src/i18n` — i18next setup and `pt`/`en` translation dictionaries
- `src/hooks` — reduced-motion, viewport width, and document meta hooks
