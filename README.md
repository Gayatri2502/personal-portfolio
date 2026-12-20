# Gayatri Samal — AI Engineer Portfolio

A fixed-viewport, tabbed portfolio focused on Generative AI, retrieval-augmented generation, agentic systems, and applied machine learning. Project details are linked to public GitHub repositories; project screenshots are loaded from repository README assets where available.

## Run locally

```sh
npm install
npm run dev
```

## Validate and build

```sh
npm run lint
npm run build
```

The portfolio is built with React, TypeScript, Vite, Tailwind CSS, Motion, and Lucide icons. Sections are navigated with tabs; the AI Lab uses in-panel pagination to keep the viewport free of page scrolling.

## Content

- **AI Lab projects:** `src/data/lab.ts` (mirrors the Alphacentauric AI Lab).
- **Certifications:** `src/data/certifications.ts` (from LinkedIn). Add `issued` and `credentialUrl` when known.
- **Themes:** light and dark, toggled in the top bar, saved in `localStorage`, defaulting to the system setting. Colours live in `src/App.css` (`.app-shell`) and `src/glass.css` (dark overrides and the glass material).
