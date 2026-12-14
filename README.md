# Rayyan Ahmed · Portfolio

Live: [ceorayyan.netlify.app](https://ceorayyan.netlify.app)

A scene-stepping portfolio. The page never scrolls: one fixed stage holds 18 full-screen scenes on a single GSAP timeline. Each wheel gesture, trackpad swipe, touch swipe or key press (arrows, Page Up/Down, Space; Home/End jump to the ends) moves exactly one stop, plays the animation in between, and rests there.

Built with Next.js 16 (App Router, TypeScript, static export), GSAP, React Three Fiber + drei (the orb and the floating work cards) and plain Three.js (the Orb Runner demo). Everything is bundled with npm; no runtime CDNs.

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

## Scenes (in order)

| # | Scene | What moves |
| --- | --- | --- |
| 1 | Hello | Hello in 8 languages, each fading in and out calmly, ending on "Hello." |
| 2 | Hero | "I am Rayyan Ahmed" in huge type with the R mark drawing itself |
| 3 | Colour wipe | Ember circle wipe, floating triangles/circles/squares, "Build." |
| 4 | Skills | Two skill marquees behind a cobalt R disc burst into colour chips with confetti, then collapse into the disc, which grows to fill the screen |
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
| `src/components/motion.ts` | The master timeline, its stops (where each step rests), and wheel/touch/key input |
| `src/components/three/` | R3F orb and work cards |
| `src/components/MapPanel.tsx`, `src/lib/map.json` | Map; regenerate with `node scripts/make-map.mjs` (Natural Earth via `world-atlas`) |
| `src/lib/game-demo.js` | Orb Runner (ported from the old site) |
| `src/app/globals.css` | Design tokens, every scene, phone layout, reduced-motion layout |
| `public/` | Served as-is: `cv.pdf`, `cv/cv.html`, `downloads/*.apk`, favicons, `site.webmanifest`, `_headers`, images |
| `media/redesign/` | Screenshots + screen recordings of the redesign (not served) |

## Common edits

- **Add a project:** add an entry to `projects` in `src/lib/data.ts` and a 16:10 image to `public/img/`. The cards, dots and timeline adjust automatically.
- **No photo for now** (Rayyan's choice, 14 Dec). The brand mark is the geometric R in `Site.tsx` (`Mark`); favicons are generated from `public/favicon.svg` with `node scripts/make-favicons.mjs`.
- **CV:** `public/cv.pdf` is generated from `public/cv/cv.html` (print to PDF, A4).

## Accessibility and performance

- No scrollbar: the page doesn't scroll at all; wheel, touch and keys step through scenes.
- Tabbing into an off-screen scene brings that scene on screen. Nav links, skip link and the mobile menu jump to scenes.
- `prefers-reduced-motion`: the stage is switched off and the page becomes a normal stacked page with every scene in its final state.
- 3D loads lazily (the orb mounts near its scene, the work cards near theirs, the game when the lab is reached). Images are WebP. The Chinese "你好" uses a 1 KB two-glyph subset of Noto Sans SC (OFL, licence in `public/fonts/`).
- Sound is on by default (a saved "off" is remembered): soft synthesized plucks, whooshes and chimes, no audio files. Browsers only allow audio after a click, tap or key press, so it starts with the first one (a wheel alone doesn't count).

The previous static site is in git history (commit `4ac81f0` on `main`).
