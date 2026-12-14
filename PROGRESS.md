# Redesign loop log (7 Dec 2026)

Method: plan → build → test → re-plan, per Rayyan's rules.

## Plan

Goal: replace the static site with the two briefs on `docs/design-reference` (DESIGN_BRIEF.md + LOOP_STYLE.md): few words, no scrollbar, scenes that move instead of the page, all real content.

Steps and how each is tested:

1. Next.js static export + Netlify config → `npm run build` produces `out/` with all old URLs.
2. Portrait cut-out → visual check of the PNG.
3. 18 scenes on one fixed stage scrubbed by scroll → headless screenshots at every scene, 1440×900 and 390×844.
4. Input → real wheel, keys, touch swipes, nav links, focus, in Playwright.
5. Reduced motion → emulated `prefers-reduced-motion`.
6. Recordings → Playwright video converted to MP4.

## Loop 1

Built everything. Tests found:

- The colour wipe sat behind the hero photo (scenes had no stacking context) → `isolation: isolate` per scene.
- Skill chips showed before their burst → from-states applied at build.
- The outline draw was invisible: `vector-effect: non-scaling-stroke` breaks `pathLength` dashes → removed on that path.
- The orb canvas was measured while its parent was scaled (60% size) → R3F `resize={{ offsetSize: true }}`.
- Work cards too small; phone mock-up showed a blank screenshot; hello gaps too thin.

## Loop 2

- Touch swipes did nothing on phones: hidden R3F canvases forced `pointer-events: auto` / `touch-action: none` over the whole screen → no pointer events inside hidden scenes, `touch-action: pan-y` on the orb.
- Phone: role chips overlapped the name, chips clipped at the edges, email and wordmark too wide → fixed.
- 98 KB render-blocking CSS from the full Chinese font → 1 KB two-glyph subset.
- Scroll length shortened (0.62 viewport per timeline unit on desktop, 0.75 on phones).

## Loop 3

- Nav targets landed mid-animation in About, Journey, Stack, Together, Contact → targets moved to rest points.
- Work heading overlapped the first card → card space fades in after the heading leaves.
- Stack hover preview flashed at the top-left corner → positioned on enter.
- Orb starts formed; "Reset" pours it.

## Final checks (all on the built `out/` folder)

- Wheel from top to bottom visits all 18 scenes in order; touch swipes (390×844) visit all 18 in order.
- No scrollbar (`scrollbar-width: none`, 0 px gutter) on desktop and phone.
- Keys: Page Down, arrows, Home, End move through scenes.
- Nav links Work, Lab, Stack, About, Contact and "Hire me" land on their scenes; mobile menu works.
- Copy email → "Copied"; sound toggle → `aria-pressed=true`; map items switch the map.
- Orb Runner starts, page scroll is locked while playing, Esc pauses.
- Focusing a link in an off-screen scene brings it on screen.
- Reduced motion: all 18 scenes visible as a normal page.
- No console errors. Remaining console warning: `THREE.Clock` deprecation, printed by @react-three/fiber itself.

Not covered: real iOS Safari / Android Chrome devices (only emulated), and frame rate on real GPUs (headless uses software WebGL).

## Loop 4 (14 Dec, Rayyan's request)

- Hero photo replaced with Rayyan's passport-size photo (suit, white background) from the `claude/meet-rayyan-video` branch: background removed with rembg, black and white, outline re-traced for the line-draw and silhouette, bottom softly faded. The intro background is now his standing arms-crossed photo.
- Logo changed from "RA" to "R" (top bar and founder monogram).
- Checked at 1440×900 and 390×844: hero, skills silhouette, founder scene.

## Loop 5 (14 Dec, Rayyan's feedback)

Plan: scroll one scene at a time · better navbar logo · premium sounds on by default · calm hello · no photo · no overlapping cards.

- Scroll replaced with scene stepping (no Lenis/ScrollTrigger): 35 stops on desktop, 36 on phones (extra stop scrolls the stack list). Inertial trackpad tails are ignored (one gesture = one step).
- New geometric R mark: cobalt badge in the navbar with "Rayyan Ahmed", large drawn mark in the hero, white R in the skills disc, founder monogram, new favicons and share image.
- New sound engine: soft plucks with reverb, filtered-noise whoosh per step, chime on copy; compressor and low master gain; throttled. On by default; unlocked on the first click, tap or key press.
- Hello: glitch, stripes and photo removed; smooth fade/slide.
- All photos of Rayyan removed (hero, silhouettes, hello background, share image).
- Work cards laid out side by side with a gap (active full size, neighbours smaller and dimmer); gallery ring radius increased. The hero name and mark no longer overlap.

Tests (built `out/`, headless Chromium): one wheel notch, a fast 6-notch flick, a trackpad swipe with a long inertial tail, ArrowDown, PageDown and one touch swipe each move exactly one stop; ArrowUp and a swipe back move one stop back; Home/End reach the ends; all 18 scenes reached in order by wheel and by touch; nav links land on their scenes; no scrollbar; game locks stepping; reduced motion shows the stacked page; sound pill shows "on" by default, audio runs after a click and not after a wheel alone, and "off" is remembered after reload; no console errors. Cards checked at 1280×720, 1440×900, 1920×1080 and 390×844.

## Loop 6 (14 Dec, Rayyan's follow-up)

Plan: remove sound · bring back one full photo · scroll that follows the design with snapping (Rayyan chose "scroll + snap").

- Sound removed completely (button, engine, all calls).
- Hero uses Rayyan's full-length standing photo (arms crossed), name behind him; R mark stays in the navbar, skills disc, founder section and favicons.
- Driver: native (hidden) scroll scrubs the timeline again; ScrollTrigger snap settles on the next stop in the scroll direction; moves under ~60 px are ignored; nav links cancel any snap in progress.

Tests (built `out/`, headless Chromium): 1, 2, 3, 5 and 8 wheel notches all come to rest exactly on a stop (1 notch = next scene); arrows, Page Down and a touch swipe settle on stops; wheel and touch reach all 18 scenes in order; nav links Work/Lab/About/Contact land on their scenes; no scrollbar; no sound button; game locks scrolling; reduced motion shows the stacked page; no console errors.

## Loop 7 (14 Dec, Rayyan's screen recording of the first version)

He asked for the black silhouette effect and the opening line effect back.
- Hello: black stripes over his darkened photo slide open from the centre to reveal the hero (calm hello text, no glitch).
- Hero: outline line draws → black silhouette → full-length photo, traced from the new photo; each stage is a scroll stop (1.85, 2.4, 3.1) so one scroll shows one stage.
- Skills: his black silhouette behind the marquees and chip burst; chips collapse into the cobalt blob again.
Tests: frames checked at each stage (1440×900, 390×844), scroll + snap suite re-run (wheel/keys/touch settle on stops, all scenes in order, no console errors); the Work nav link re-tested 4× during snapping.

## Loop 8 (14 Dec): live site lost all scroll animations after merge

Cause: Netlify's edge injects an HTML comment ("This site is hosted on Netlify…") plus a line break into `<head>`. React saw nodes it didn't render, threw hydration error #418 and re-rendered the whole document, which removed the `motion` class set by the boot script, so the site fell back to the plain stacked (reduced-motion) layout. Reproduced locally by injecting the same comment into `out/index.html`.
Fix: the boot script (runs before hydration) removes comment and blank text nodes from `<head>`; Site.tsx re-applies the `motion`/`calm` class if a re-render ever removes it.
Tests: with the injected comment, no #418 and the stage runs; snap suite and all 39 stops screenshotted at 1440×900, no console errors.
