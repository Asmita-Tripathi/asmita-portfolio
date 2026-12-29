# Asmita Tripathi · Portfolio

Personal portfolio site, built with Next.js (App Router), React and Tailwind CSS v4.

Live: https://asmita-portfolio-lyart.vercel.app

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Where things live

| Path | What it holds |
| --- | --- |
| `data/` | All site content: profile, stats, projects, experience, skills, research and certification. Edit these to update the site. |
| `components/sections/` | One component per page section (Hero, About, Projects, Experience, Skills, Research, Contact). |
| `components/ui/` | Small shared pieces: logo, section header, tags, icons, copy-email button. |
| `components/Navbar.tsx` | Sticky navigation with active-section highlight and mobile menu. |
| `app/layout.tsx` | Fonts and page metadata (title, description, link previews). |
| `app/icon.svg`, `app/apple-icon.tsx`, `app/opengraph-image.tsx` | Favicon, home-screen icon and the link preview image. |
| `app/globals.css` | Theme colours and a few shared styles; everything else is Tailwind classes. |
| `public/` | Photo, research paper and certificate PDFs. |

## Adding a project

Add an entry to `data/projects.ts`. The Projects section and the stats pick it up automatically,
except the "Featured Projects" count in `data/site.ts`, which you update by hand.
