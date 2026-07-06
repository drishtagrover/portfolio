# Drishta Portfolio — Agent Guide

## Commands

| Command | What it does |
|---------|-------------|
| `npm run dev` | Start Vite dev server at http://localhost:5173 |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve the production build locally |

No test, lint, typecheck, or formatter tooling is configured.

## Architecture

- **Vite 5 + React 18** SPA. Entry: `index.html` → `src/main.jsx` → `src/App.jsx`.
- No client-side routing — all sections are stacked vertically with anchor links.
- **CSS Modules** (`*.module.css`) co-located with each component.
- All project data lives in `src/data/projects.js`. The other data arrays (`experiences`, `skillGroups`, `contactLinks`, stack arrays) are hardcoded inside their respective component files.

## Customization points

| What | Where |
|------|-------|
| Projects | `src/data/projects.js` |
| Experience items | `experiences` array in `src/components/Experience.jsx` |
| Skill groups | `skillGroups` array in `src/components/About.jsx` |
| Contact links | `contactLinks` array in `src/components/Contact.jsx` |
| Hero stats / tech stack | inline arrays in `src/components/Hero.jsx` |

## Notable

- No lint, format, or type check config exists. Code is plain JSX without TypeScript.
- The app uses `IntersectionObserver` for scroll-in animations (class `fade-in` + `.visible` toggling in `Experience.jsx`).
- Google Fonts (Space Grotesk, DM Sans, JetBrains Mono) loaded from `index.html` `<head>`.
- Static assets (JPEG logos) live in `public/`.
