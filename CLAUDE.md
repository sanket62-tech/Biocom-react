# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

`my-react-app` (under `D:\Biocom\frontend`) is a Vite + React 19 app in plain JavaScript/JSX (ES modules, no TypeScript). No router, state library or test runner is installed yet. The repo is not under git.

## Commands

Run from `my-react-app/`:

- `npm run dev` — Vite dev server with HMR
- `npm run build` — production build to `dist/`
- `npm run preview` — serve the built output
- `npm run lint` — ESLint over the whole project (`dist` is ignored)

There is no test setup, so there is no single-test command.

## Architecture

Feature-based layout under `src/`. `@` is an alias for `src` (set in `vite.config.js`), e.g. `import { ROUTES } from '@/constants'`.

- `main.jsx` → `App.jsx` is the app shell. Providers and routing are meant to be composed here from `app/` (`providers/`, `router/`, `store/`); those folders are still empty.
- `features/<name>/` (auth, dashboard, users) each hold `components/`, `hooks/`, `services/`, `pages/` and an `index.js` that is the feature's public API. Add a new domain by adding a folder here.
- `components/` (`ui/`, `layout/`), `hooks/`, `services/`, `utils/`, `pages/` are shared and feature-agnostic.
- `constants/` is the single source of truth for routes (`ROUTES`), API paths (`API`), storage keys (`STORAGE_KEYS`) and app values (`APP_NAME`, `PAGE_SIZE`, `STATUS`), all re-exported from `constants/index.js`. Use these instead of hard-coding strings.
- `config/env.js` wraps `import.meta.env`; env vars must be prefixed `VITE_` (see `.env.example`, e.g. `VITE_API_BASE_URL`).

Dependency direction: features may import from shared folders and `constants`, never the reverse. Features should import each other only through their `index.js`.

Empty folders contain a `.gitkeep`; delete it once the folder has real files.

## Tooling notes

- `vite.config.js` uses `@vitejs/plugin-react` (Oxc-based) and enables Vite devtools for `serve` only (`devtools.apply: 'serve'`).
- ESLint uses the flat config in `eslint.config.js` (`js.configs.recommended`, `react-hooks` flat recommended, `react-refresh` vite preset) for `**/*.{js,jsx}`. Because `react-refresh` is on, keep component files exporting only components so HMR works.
- The React Compiler is intentionally not enabled (see README).
