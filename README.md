# Rayyan Ahmed · Portfolio

Live: [ceorayyan.netlify.app](https://ceorayyan.netlify.app)

A scroll-and-snap portfolio. One fixed stage holds 18 full-screen scenes on a single GSAP timeline, and the (hidden) scroll position drives it, so animations follow the visitor's scroll. When scrolling stops, the page settles on the next scene in the direction of travel (tiny accidental scrolls are ignored). Long parts of the design (projects, lists) take more scrolling. Wheel, trackpad, touch and keys all work.

Built with Next.js 16 (App Router, TypeScript, static export), GSAP + ScrollTrigger, React Three Fiber + drei (the orb and the floating work cards) and plain Three.js (the Orb Runner demo). Everything is bundled with npm; no runtime CDNs.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npx serve out      # preview the build
```

## Netlify

`netlify.toml` already sets it up:

- Build command: `npm run build`
- Publish directory: `out`
- Node 22

`public/_headers` is copied into `out/`, so the APK and CV headers still apply.

## Vercel (alternative host)

`vercel.json` is included (Next.js, build `npm run build`, output `out`, plus the APK/CV headers). To host on Vercel: vercel.com → Add New → Project → import `ceoraynuc/portfolio` → project name `therayyan` (gives therayyan.vercel.app) → Deploy. Production branch: `main`.

## Scenes (in order)

| # | Scene | What moves |
| --- | --- | --- |
| 1 | Hello | Hello in 8 languages, fading calmly (no glitch), over a darkened photo seen through black stripes that slide open to reveal the hero |
| 2 | Hero | "I am Rayyan Ahmed" behind Rayyan: a line draws his outline → fills into a black silhouette → his full-length photo (each stage is its own scroll stop) |
| 3 | Colour wipe | Ember circle wipe, floating triangles/circles/squares, "Build." |
| 4 | Skills | Two skill marquees behind his black silhouette burst into colour chips with confetti, then collapse into a cobalt blob that fills the screen |
| 5 | Devices | Blob fills the screen; laptop + phones with real project screenshots |
| 6 | Orb | "Code that feels alive." + a particle orb that swirls under the pointer/finger; "Reset" pours it again |
| 7 | Process ring | Idea → Design → Code → Ship; a dot travels the ring, big number in the centre |
| 8 | Selected work | 8 projects as floating, tilted 3D cards; left progress dots, meta, tags, "Live site" pill |
| 9 | GitHub fan | Screenshot cards on a 3D ring that turns with scroll |
| 10 | Game lab | The Great Cheese Escape (APK download) + the playable Orb Runner demo |
| 11 | Stack | Dark two-column list with icons; hover shows a floating preview card |
| 12 | Founder | Line-drawn R mark, Raynuc facts, CV |
| 13 | Journey | Work + study timeline |
| 14 | Places | Karachi · Orangi · Nigeria list + light map that moves and draws the route |
| 15 | Kind words | Testimonial excerpts, one at a time |
| 16 | Work together | CTA |
| 17 | Say hello | Giant email, copy button, Email · Call · GitHub · LinkedIn · City |
| 18 | Footer | Giant RAYYAN wordmark |

## Where things live

| Path | What |
| --- | --- |
| `src/lib/data.ts` | All text content (projects, stack, journey, places, quotes). Edit here. |
| `src/components/Site.tsx` | Markup for every scene |
| `src/components/motion.ts` | The master timeline, its stops (where scrolling settles), and the scroll + snap driver |
| `src/components/three/` | R3F orb and work cards |
| `src/components/MapPanel.tsx`, `src/lib/map.json` | Map; regenerate with `node scripts/make-map.mjs` (Natural Earth via `world-atlas`) |
| `src/lib/game-demo.js` | Orb Runner (ported from the old site) |
| `src/app/globals.css` | Design tokens, every scene, phone layout, reduced-motion layout |
| `public/` | Served as-is: `cv.pdf`, `cv/cv.html`, `downloads/*.apk`, favicons, `site.webmanifest`, `_headers`, images |
| `media/redesign/` | Screenshots + screen recordings of the redesign (not served) |

## Common edits

- **Add a project:** add an entry to `projects` in `src/lib/data.ts` and a 16:10 image to `public/img/`. The cards, dots and timeline adjust automatically.
- **Photo:** `public/img/rayyan-full.webp` is Rayyan's full-length standing photo (`p1.jpg` on the `claude/meet-rayyan-video` branch) with the background removed (rembg). The brand mark is the geometric R in `Site.tsx` (`Mark`); favicons come from `public/favicon.svg` via `node scripts/make-favicons.mjs`.
- **CV:** `public/cv.pdf` is generated from `public/cv/cv.html` (print to PDF, A4).

## Accessibility and performance

- No visible scrollbar on any browser; native scrolling is kept, so keyboard and assistive tech still work.
- Tabbing into an off-screen scene brings that scene on screen. Nav links, skip link and the mobile menu jump to scenes.
- `prefers-reduced-motion`: the stage is switched off and the page becomes a normal stacked page with every scene in its final state.
- 3D loads lazily (the orb mounts near its scene, the work cards near theirs, the game when the lab is reached). Images are WebP. The Chinese "你好" uses a 1 KB two-glyph subset of Noto Sans SC (OFL, licence in `public/fonts/`).
- No sound (removed at Rayyan's request, 14 Dec).

The previous static site is in git history (commit `4ac81f0` on `main`).

## Hosting
Git import on Vercel, Netlify, Railway, Wasmer or Render: see [HOSTING.md](HOSTING.md).
