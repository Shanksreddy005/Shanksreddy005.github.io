# QueryMind Portfolio

Personal portfolio site — *"Building AI systems that reason, act, and prove themselves."*
React 19 + Vite single-page app with custom CSS (Tailwind supplies the preflight reset only), Framer Motion animations, Lenis smooth scrolling, and a case-study modal.

This project is a local reconstruction of the `query-mind-portfolio` app published from Emergent's preview (`https://query-mind-portfolio--26f5fjse.preview.emergentagent.com/`), because the Emergent free tier cannot export to GitHub. The original sources were recovered from the preview's published source map (`/static/js/bundle.js.map`).

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # serve dist/ at http://localhost:4173
```

## Structure

```
index.html            Entry document (meta, title, #root)
src/index.jsx         React root, React Query provider
src/App.jsx           The entire page: nav, hero, architecture, work grid, expertise,
                      philosophy, about, contact, case-study modal, data arrays
src/index.css         Fonts import, Tailwind directives, design tokens (:root vars), base
src/App.css           All component styles + responsive breakpoints
public/favicon.svg    Site icon
public/assets/resume.pdf   Phone-redacted resume linked from all Resume buttons
vite.config.js        React plugin, "@" -> src alias
tailwind.config.js    Tailwind v3 config
postcss.config.js     Tailwind + autoprefixer
```

## Editing notes

- Content lives in `src/App.jsx`: the `projects` and `expertise` arrays, and the section copy.
- Styling lives in `src/App.css` (component classes) and `src/index.css` (tokens: `--paper`, `--ink`, `--blue`, ...).
- Links: `resumeUrl` points to `/assets/resume.pdf` (relative to the site root, see `public/`); GitHub/LinkedIn/email constants are at the top of `App.jsx`.
- Fonts (DM Sans, DM Mono, Playfair Display) load from Google Fonts via `@import` in `src/index.css`.

## Reconstruction notes

- Recovered from the preview source map: `src/App.js` (15,694 B), `src/index.js`, `src/App.css`, `src/index.css`. Renamed to `.jsx` because Vite 8 requires JSX in `.jsx` files (the original CRA build allowed JSX in `.js`).
- The original `resumeUrl` pointed to Emergent's CDN copy of the resume (which included a phone number); it now points at the redacted local copy in `public/assets/resume.pdf`.
- Emergent overlay/dev-server code from the original build is not part of this project.
- Dependencies were re-resolved to current versions: react / react-dom 19.3, framer-motion 15, lenis 1.3, @tanstack/react-query 5.109, Vite 8, @vitejs/plugin-react 6, tailwindcss 3.4. `lucide-react` is pinned at 0.577 because 1.x removed the `Github` / `Linkedin` brand icons used by the original design.
