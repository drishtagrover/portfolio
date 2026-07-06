# Drishta Grover — Portfolio

React + Vite portfolio site.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

## Project structure

```
src/
├── components/
│   ├── Nav.jsx / Nav.module.css
│   ├── Hero.jsx / Hero.module.css
│   ├── About.jsx / About.module.css
│   ├── Experience.jsx / Experience.module.css
│   ├── Projects.jsx / Projects.module.css
│   ├── ProjectOverlay.jsx / ProjectOverlay.module.css
│   ├── Contact.jsx / Contact.module.css
│   └── Footer.jsx / Footer.module.css
├── data/
│   └── projects.js        ← all project content lives here
├── styles/
│   └── global.css
├── App.jsx
└── main.jsx
```

## Customizing content

- **Projects** — edit `src/data/projects.js`
- **Experience** — edit the `experiences` array inside `Experience.jsx`
- **Skills** — edit the `skillGroups` array inside `About.jsx`
- **Contact links** — edit the `contactLinks` array inside `Contact.jsx`
- **Stats / badge** — edit directly in `Hero.jsx`
