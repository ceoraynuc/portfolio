---
name: software-walkthrough-video
description: Make a "Software Walkthrough" style animated video (code-drawn app window, cursor clicks, camera zooms, spotlights, step pills, synthesized sound) that shows one of Rayyan's projects, and render it to MP4.
---

# Software Walkthrough video

Use this skill when Rayyan asks for a walkthrough / promo / demo video of a project (a website, app or game he built), or when a scheduled task says to make the project video.

## Files
- `references/style-prompt.md`: the full style brief (look, motion, sound, rules, timing, storyboard step, render steps). Read it completely first. It is the ground truth.
- `references/reference.html`: the complete working reference animation (CM helpers, SFX sound kit, player, scenes, score). Build on it; keep the page, player, CM and SFX blocks unchanged.

The same two files are also kept in the GitHub repo `ceoraynuc/portfolio` on branch `docs/design-reference`, folder `video-style/`, for scheduled runs that don't have this skill.

## Workflow
1. **Get the content.** Learn the project from its repo: README, PROGRESS.md, the app's real screens (run it and screenshot it, or use its `media/` screenshots). The video shows THIS project's real flow and name, redrawn in code in the style. Never copy a third party's UI, name or logo.
2. **Voiceover.** If Rayyan is present, ask for a script/voiceover and word timings as the style brief says. If he isn't (scheduled run), make a no-voiceover version: write short on-screen captions/step names and time the timeline (TL) from them, 20–40 s, 3–5 s per step, 1.5 s hold on the result.
3. **Storyboard.** If Rayyan is present, show a 6–10 panel storyboard page first and wait for his OK (see the brief). In an unattended run, skip the wait: make the storyboard page anyway (save it next to the video) and continue.
4. **Build** one self-contained HTML file from `reference.html`: replace TL, CAM, CURSOR, STEP_NAMES, the app pieces, spotlights, titleCard, notification, outroCard and scoreSound for the project. Keep `window.seek`, `window.DURATION`, `window.scoreSound`, `window.SFX` and the "Load voiceover" button. Load DM Sans / DM Mono before the first draw. Every frame is a pure function of t; seeded randomness only; each frame well under 50 ms; text sizes for phones (title ≥ 90 px, step callouts 28 px, app text ≥ 18 px, lower third 40 px at 1280x720).
5. **Render MP4** (if code can run): headless Chrome (Playwright), call `window.seek(i / 30)` for every frame, capture the canvas, pipe frames to ffmpeg (H.264, `-preset veryfast`, yuv420p, 1280x720 or 1920x1080), render audio with `SFX.render(window.scoreSound, window.DURATION, 48000, { voiceover: false })` and mux it in. Check a few frames by looking at them.
6. **Deliver:** commit `video/<project>-walkthrough.html`, the storyboard page and the MP4 (keep it small, e.g. under 15 MB) to the project's repo in a `media/video/` folder on the branch that task uses, and send the MP4 (plus the HTML) to Rayyan with SendUserFile. Publishing the HTML as an artifact is fine if the session can.

## Rules
- Facts and numbers on screen must be true for the project (real features, real counts). No invented users, ratings or results.
- Few words on screen; Rayyan prefers short labels over sentences.
- Use the project's own name (it's Rayyan's). For anything that isn't his, invent a name.
