# AGENTS.md

## Commands
- `npm run dev` — Start dev server with HMR
- `npm run build` — Production build to `dist/`
- `npm run lint` — ESLint check
- `npm run preview` — Preview production build locally

## Stack
- React 19 + Vite 8 (no TypeScript)
- CSS Modules (`.module.css`) for component-scoped styling
- ESLint flat config

## Key Conventions
- Each component has its own `ComponentName.module.css`
- All class names use `camelCase`
- Static weather data lives in `src/data/` — no API calls
- `App.jsx` manages `isCelsius` state and passes it down via props
- `StatItem.jsx` is a reusable sub-component of `StatGrid`

## Verify Before Committing
Run `npm run lint` — build must pass with no errors.
