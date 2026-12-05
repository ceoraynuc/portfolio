---
name: clean-tech-video
description: Make a "Clean Tech" kinetic-type explainer video (off-white dot grid, Inter Tight words rising, blue pill on the key word, white UI cards, synthesized sound) about one of Rayyan's projects or ideas, and render it to MP4. Can be mixed with the Software Walkthrough style.
---

# Clean Tech video

Use this skill when Rayyan asks for an explainer / promo / launch video in the Clean Tech style, or a scheduled task says to make one, or a video should mix Clean Tech with the Software Walkthrough style.

## Files
- `references/style-prompt.md`: the full style brief (look, type, motion, emphasis, cuts, sound, rules, timing, storyboard step, render steps). Read it completely first. It is the ground truth.
- `references/reference.html`: the complete working reference animation (CM helpers, SFX kit, player, scenes, score). Build on it; keep the page, player, CM and SFX blocks unchanged.

The same files are also in the GitHub repo `ceoraynuc/portfolio`, branch `docs/design-reference`, folder `video-style/clean-tech/`, for scheduled runs that don't have this skill.

## Workflow
1. **Content.** Learn the subject from its repo (README, PROGRESS.md, PLATFORM_BRIEF.md, media/ screenshots) or from Rayyan. Write short statements: 2–6 key words per sentence, one key word per statement gets the blue pill.
2. **Voiceover.** If Rayyan is present, ask for a script/voiceover and word timings as the brief says. If not (scheduled run), make a no-voiceover version timed from the on-screen words: hook under 2 s, one new element every 0.3–1 s, takeaway held about 1.5 s, 15–40 s total.
3. **Storyboard.** If Rayyan is present, show a 6–10 panel storyboard page and wait for his OK. In an unattended run, save the storyboard page next to the video and continue.
4. **Build** one self-contained HTML from `reference.html`: replace TL, CUTS, BUMPS, counters, diagram pieces, scene functions, SCENES and scoreSound for the topic. Keep background(), cam(), the vignette, the ui-kit helpers, `window.seek`, `window.DURATION`, `window.scoreSound`, `window.SFX`, and the Load voiceover button. Load Inter Tight (500–800) and JetBrains Mono (500, 700) before the first draw. Pure function of t, seeded randomness, each frame < 50 ms. Phone sizes at 1280x720: statements ≥ 78 px, card text ≥ 26 px, mono labels ≥ 18 px, key numbers ≥ 120 px.
5. **Render MP4:** headless Chrome (Playwright), `window.seek(i / 30)` per frame → ffmpeg H.264 `-preset veryfast`, yuv420p; audio from `SFX.render(window.scoreSound, window.DURATION, 48000, { voiceover: false })` muxed in. Look at a few frames to check.
6. **Deliver:** commit the HTML, storyboard and MP4 to the project repo's `media/video/` on the branch that task uses; send the MP4 to Rayyan with SendUserFile.

## Mixing with Software Walkthrough
When a video mixes both styles (e.g. an AI feature promo): use Clean Tech scenes for the hook, the "why" and the takeaway (kinetic type, pills, small diagrams, counters), and a Software Walkthrough segment (app window, cursor, camera zoom, spotlight, step pill) for the live product demo. Keep ONE player, one CM/SFX block and one timeline; join the segments with the `composite` cuts (a zoom-through into the app window, a push back out). Load both styles' fonts (Inter Tight + JetBrains Mono, DM Sans + DM Mono). Keep each style's own rules inside its segment, keep one accent family (blue), and one continuous sound bed.

## Rules
- Facts and numbers on screen must be true (real features, real counts). No invented users, ratings or results.
- Few words on screen; Rayyan prefers short labels over sentences.
- Use the project's own name (it's Rayyan's); invent names for anything else.
