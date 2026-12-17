# Website Structure

Routing is hash-based (`#/…`), so it works on GitHub Pages without server configuration.

| Page | URL | Contents |
|---|---|---|
| Home | `#/` | Hero (name, role, intro, View portfolio + CV CTAs, clickable artwork collage) · discipline marquee · **Selected work** (4 featured, mixed-ratio grid) · About teaser · Skills & tools · Contact |
| Work | `#/work` | Category filters with counts · Grid (masonry) / Index (hover preview) views |
| Case study | `#/work/<slug>` | Cover · title · category · type · role · tools · overview · objective · concept · process · final artwork & mockups (full / pair / trio / compare) · deliverables · tools · next project · related work · full-size viewer |
| About | `#/about` | Statement · portrait placeholder · bio · education · interests · objective · CV · skills & software · contact |
| Contact | `#/contact` | Email (copy / mailto) · CV · LinkedIn / Behance / Instagram · location |

## Categories (from Mario)
Social Media Design · Brand Identity & Branding · UI/UX Design · Video Editing · Motion Graphics.

## Content model (all JSON, no backend)
- `src/data/site.json` — personal details, about, skills, software, links, CV path.
- `src/data/categories.json` — filter categories.
- `src/data/projects.json` — each project: summary, role, deliverables, tools, overview, objective, concept, process, cover, `blocks`, optional `videoUrl`.
