# 🚀 Rahul Pal — Portfolio

A modern, animated, fully responsive portfolio for a **Full Stack AI Engineer**, built with Next.js 15 (App Router) and statically exported. Dark-first with a light/dark toggle, glassmorphism cards, aurora gradient backgrounds, scroll animations, and a data-driven content model that's easy to edit.

## ✨ Features

- **Dark / light theme toggle** (defaults to dark) via `next-themes`, no flash on load
- **Motion** — scroll-reveal, staggered grids, typewriter hero, hover micro-interactions (`motion`), all respecting `prefers-reduced-motion`
- **Sections** — Hero, About, Skills, Projects (with category filters), Experience timeline, Contact
- **Dedicated `/projects` page** listing every project
- **mailto contact form** — opens the visitor's mail client, no backend needed
- **Static export** (`output: "export"`) — deploys anywhere as plain HTML/CSS/JS
- **SEO** — Open Graph image, `sitemap.xml`, `robots.txt`, rich metadata, semantic HTML + a11y

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router) · React 19 · TypeScript
- **Styling:** Tailwind CSS v4 (CSS-based config in `globals.css` — no `tailwind.config.js`)
- **Animation:** [`motion`](https://motion.dev) (Framer Motion)
- **Theme:** [`next-themes`](https://github.com/pacocoursey/next-themes)
- **Icons:** `lucide-react` (UI) + `react-icons` (brand/tech logos)
- **Fonts:** Geist, Geist Mono, Space Grotesk (`next/font`)

## 🚀 Getting Started

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build      # static export → ./out
npx serve out      # preview the exported site (do NOT use `next start` with output: export)
```

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx            # fonts, metadata, <Providers>
│   ├── page.tsx              # home (composes the sections)
│   ├── providers.tsx         # ThemeProvider + MotionConfig
│   ├── globals.css           # Tailwind v4 + design tokens (colors, dark mode)
│   ├── projects/page.tsx     # /projects route
│   ├── opengraph-image.png   # social share image (1200×630)
│   ├── sitemap.ts, robots.ts
├── components/
│   ├── layout/               # Navbar, Footer, SocialRail
│   ├── sections/             # Hero, About, Skills, ProjectsPreview, Experience, Contact
│   └── ui/                   # Button, Card, Badge, ProjectCard, ThemeToggle, …
├── hooks/                    # useTypewriter, useActiveSection
└── lib/
    ├── data.ts               # ⭐ ALL content lives here
    ├── icons.ts              # skill/social icon + color maps
    ├── types.ts, utils.ts
```

## 🎨 Customization — edit `src/lib/data.ts`

Almost everything is data-driven. Open **`src/lib/data.ts`** and edit:

- **`profile`** — name, roles (typewriter), tagline, bio, location, email, `openToWork`
- **`socials`** — GitHub / LinkedIn / X / Email links
- **`skillGroups`** — categorized tech (icons resolve automatically from `src/lib/icons.ts`)
- **`projects`** — each project's title, category, description, tech, `github` / `demo` / `npm` links, and `featured` flag (featured ones show on the home page; all show on `/projects`)
- **`experience`** — work, education, and community entries. Mark ongoing ones with `current: true` to surface them in the side-by-side "Currently" cards; the rest render as the timeline below. Supports `points` (bullets), `description`, `location`, and `note` (e.g. CGPA)

### Other common tweaks

| Want to… | Where |
|---|---|
| Add a **Résumé** button | Drop a PDF in `public/`, set `profile.resumeUrl` (e.g. `"/Rahul_Pal_Resume.pdf"`) |
| Change the **contact email** | `profile.email` in `data.ts` |
| Change **default theme** | `defaultTheme` in `src/app/providers.tsx` (`"dark"` / `"light"` / `"system"`) |
| Adjust **colors** | CSS variables in `src/app/globals.css` (`:root` and `.dark`) |
| Set the **deploy URL** (for SEO/OG) | `SITE_URL` in `layout.tsx`, `sitemap.ts`, `robots.ts` |
| Regenerate the **OG image** | Replace `src/app/opengraph-image.png` (1200×630) |

## 🚀 Deployment

This is a **static export**, so `npm run build` produces a fully static `out/` folder. Deploy it to:

- **Vercel** (recommended) — zero config
- **Netlify / Cloudflare Pages / GitHub Pages / any static host** — serve the `out/` directory

> If deploying to a **subpath** (e.g. GitHub Pages project site), set `basePath`/`assetPrefix` in `next.config.ts`.

## 📧 Contact

Rahul Pal — [@devMonkRahul](https://github.com/devMonkRahul) · [LinkedIn](https://linkedin.com/in/rahul---pal) · rahulpal.dev0@gmail.com
