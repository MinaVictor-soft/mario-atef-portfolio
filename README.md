# Mario Atef — Portfolio Prototype

Interactive **prototype** (Stage 1) for Mario Atef, Junior Graphic Designer.
All projects, copy and contact details are **demonstration content**.

**Live prototype:** https://minavictor-soft.github.io/mario-atef-portfolio/

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Replace the demo content

All content lives in JSON — no database or backend:

- `src/data/site.json` — name, intro, about, skills, software, contact links, CV path
- `src/data/projects.json` — projects and case-study blocks
- `src/data/categories.json` — portfolio filter categories

To use real artwork, add an image under `public/` and set `"src": "projects/my-image.jpg"` on any image
(it overrides the generated placeholder `art`).

Routing uses `#/…` URLs, so the build works on GitHub Pages without extra server setup.
