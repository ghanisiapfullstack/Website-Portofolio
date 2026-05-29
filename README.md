# Ghani's Portfolio

Personal portfolio for Ghani Fabihaziq — a Software Engineering student focused on backend development and applied machine learning.

Built with **React + Vite + Tailwind CSS** following a "Kinetic Minimalist" design system (white surface, deep slate text, vibrant purple accent).

---

## Tech Stack

- React 19 (JSX)
- Vite (build tool & dev server)
- Tailwind CSS 3 (utility-first styling, custom theme tokens)
- Lucide React (icons)
- Inter font (via Google Fonts)

---

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173.

### Other scripts

```bash
npm run build     # production build → /dist
npm run preview   # preview the production build locally
npm run lint      # run ESLint
```

---

## Project Structure

```
Web-Porto/
├── public/
│   ├── profile.jpg           ← drop your headshot here (filename matters)
│   ├── projects/             ← drop project screenshots here
│   │   ├── faceattend.png
│   │   ├── tbc-detector.png
│   │   ├── fakenews.png
│   │   ├── clash-of-bang.png
│   │   └── carbonova.png
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── ui/               # primitives: Button, SectionHeading, TechPill
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   ├── profile.js        # bio, hero copy, social links
│   │   ├── skills.js         # skill groups
│   │   └── projects.js       # selected projects + image paths
│   ├── hooks/
│   │   └── useScrollSpy.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css             # Tailwind directives + base layer
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── index.html
└── package.json
```

---

## Adding Your Images

The site uses graceful fallbacks — it will run fine before you add images, showing a placeholder. To replace them:

1. **Headshot**: save as `public/profile.jpg` (square ratio recommended, e.g. 600×600).
2. **Project screenshots**: save into `public/projects/` using these exact filenames:
   - `faceattend.png`
   - `tbc-detector.png`
   - `fakenews.png`
   - `clash-of-bang.png`
   - `carbonova.png`

   Recommended ratio: **16:10** (e.g. 1280×800) — the card crops to that.
   PNG or JPG both work; just keep the filename and extension matching.

If you want different filenames, update the `image` field in `src/data/projects.js`.

---

## Editing Content

All site copy is data-driven — no need to touch components for normal updates.

- **Bio, hero headline, social links** → `src/data/profile.js`
- **Skills** → `src/data/skills.js`
- **Projects** → `src/data/projects.js`

---

## Design System

Defined in `tailwind.config.js`:

| Token | Value | Usage |
|-------|-------|-------|
| `ink` | `#0F172A` | Primary text |
| `slateGray` | `#64748B` | Secondary text |
| `accent` | `#7C3AED` | Headings periods, highlights, interactive |
| `accent.soft` | `#F5F3FF` | Section backgrounds |
| `surface` | `#FFFFFF` | Page surface |
| `hairline` | `#E2E8F0` | Borders, dividers |

Custom animations: `pulse-ring` (hero photo), `fade-up`, `shimmer`.

---

## Deploy

The `dist/` folder produced by `npm run build` is a static SPA. It deploys to:

- **Vercel**: import the repo, framework preset = Vite, no extra config needed.
- **Netlify**: build command `npm run build`, publish directory `dist`.
- **GitHub Pages**: serve `dist/` (consider `vite-plugin-gh-pages` or a CI workflow).
