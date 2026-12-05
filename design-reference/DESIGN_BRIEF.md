# Portfolio redesign brief (from Rayyan, 5 Dec 2026)

Rayyan shared two screen recordings of portfolio sites he likes. Key frames are in `frames/`. **They are someone else's sites: use them only as inspiration for style, motion and layout. Never copy their name, photo, text, project images or branding.** All content comes from Rayyan's own portfolio (current `index.html`, `cv/`, `images/`).

## What Rayyan wants

1. **Few words.** Only the necessary words: short headings, 1–5-word labels, no paragraphs. Long sentences "look weird". Every section should be readable at a glance.
2. **"Not scrolling the page, scrolling the components."** No visible scrollbar. The screen stays put while components move: full-screen pinned scenes where scrolling (wheel / touch / keys) drives the animation of cards, text and 3D objects. Each scroll step feels like the next scene arriving, not a page sliding up.
3. **Components and screens like the recordings** (below).
4. Any framework is fine: Next.js, Three.js, GSAP, etc.

## Recording 1: projects carousel (`frames/projects-*.jpg`)

- Dark, near-black background, soft vignette.
- Small eyebrow label ("SELECTED WORK") + one short 2-line heading.
- Project images are **floating 3D cards** (rounded, slightly tilted, perspective, depth/blur) that drift through space as you scroll: the active project is large and sharp in the middle, the next and previous ones are smaller, tilted, blurred and drifting in from or out to the sides.
- Per project: tiny meta line (year · client · type), **project name** in a bold heading, maybe one short line, small tag chips, and a small pill button ("Read more") with a yellow accent dot.
- Vertical progress dots on the left edge show where you are; the active dot is yellow.
- Ends with a centered "Ways we can work together."-style call to action.

## Recording 2: intro and about (`frames/intro-*.jpg`)

- **Intro:** a "hello" in several languages flashes one after another, with a glitch/slice text transition and a cinematic darkened photo/video background. For Rayyan, use languages that fit him (e.g. Urdu سلام, English Hello, Arabic مرحبا, Punjabi, Pashto, Chinese 你好…).
- **Hero:** light off-white paper/grid texture background. A hand-drawn line traces the outline of the person, which fills into a **silhouette, then a cut-out photo**. Huge bold name text sits **behind** the person ("I am" small, then the name in two big lines), so the photo overlaps the text.
- A bold color-wipe transition (orange with floating triangles, circles and squares) leading into the next scene.
- **Skills:** the silhouette stays in the center while two marquee lines of skills scroll across behind it in opposite directions ("Product UI ✦ Experience design ✦ …", the second line in blue), with a motion-blur effect.
- The marquee words then **burst into colorful pill chips** scattered around the person (with confetti-like lines), then collapse into a blue blob…
- …which expands into a **full blue scene** with wavy gradient shapes and **floating device mockups** (phones, watch) showing a project, labeled with the project name.

## Rayyan's material to use

- Name: Rayyan Ahmed. Use his existing portrait (`images/about-photo*.jpg`). For the cut-out effect, remove the background (generate a transparent PNG with a background-removal step if a tool is available; otherwise use a masked/duotone treatment) and say what was done.
- Existing sections to keep, with fewer words: hero, about, skills/expertise, projects, game lab (Orb Runner demo + APK downloads), experience, testimonials, contact, CV download.
- Live site: ceorayyan.netlify.app (Netlify; keep it deployable there).
