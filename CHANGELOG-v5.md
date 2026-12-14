# v5 — what changed

## Design (public site)
- New palette "Ink & Champagne": deep navy ink + champagne gold (dark), ivory + indigo (light). Chosen to match the warm tones of the hero photo. All colours are tokens at the top of `frontend/web/src/styles/global.css`.
- Hero rebuilt: fluid type (`clamp`), arch-framed portrait, stat chips, works from 320px to 2560px.
- `global.css` rewritten from scratch (the old file had layers of `!important` overrides).
- Removed the fake "loading" screen and custom cursor; removed GSAP/Framer/Firebase from the public bundle; the 3D orb now lazy-loads on the Research page only.
- Project and Research pages show multi-image galleries with a keyboard-friendly lightbox.
- Optional images for awards, workshops, leadership, experience, education.

## Admin panel ("Portfolio Studio")
- Every section is editable: profile, site text, services, projects, research/publications, experience, education, skills, awards, workshops, leadership, references, coursework & hobbies.
- Add / edit / duplicate / reorder / delete items; per-item **Draft (hidden)** vs **Published**.
- Multi-image upload (drag & drop, several at once, reorder, cover image) for projects and research; single images elsewhere; or paste an image link.
- Whole-site **Save draft** (private) and **Publish**, with undo/discard, Ctrl+S, unsaved-changes warning, light/dark theme, mobile layout.
- Overview page with publish status, counts and setup health (API / Firebase / Cloudinary).

## Backend
- `GET /api/portfolio` strips draft items server-side (they never reach visitors).
- New `GET /api/portfolio/admin`, `DELETE /api/portfolio/draft`; publishing clears the draft; only known sections are accepted.
- `/api/health` reports Cloudinary status.

## Upgrading existing data
Old published content (tuples, plain-string awards, skills as an object) is converted automatically on load — nothing to migrate. Open the admin, check, and press Publish once.
