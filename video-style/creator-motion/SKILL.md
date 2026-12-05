---
name: creator-motion-video
description: Make a high-energy "Creator Motion Graphics" kinetic-type video (huge Anton caps slamming in, yellow serif accent, highlighter swipes, hand-drawn circles, tilted mockups, rolling green counters, whip/glitch/flash cuts, film grain) about one of Rayyan's projects, and render it to MP4. Can be mixed with the Clean Tech and Software Walkthrough styles.
---

# Creator Motion Graphics video

Use this skill when Rayyan asks for a hype / launch / social video in the Creator Motion Graphics style, a scheduled task says to make one, or a video should mix this style with Clean Tech or Software Walkthrough.

## Files
- `references/style-prompt.md`: the full style brief (look, type, motion, emphasis, cuts, chrome, sound, rules, timing, storyboard step, render steps). Read it completely first. It is the ground truth.
- `references/reference.html`: the complete working reference animation (CM helpers, SFX kit, player, compositor, scenes, score). Build on it; keep the page, player, CM and SFX blocks unchanged.

The same files are in the GitHub repo `ceoraynuc/portfolio`, branch `docs/design-reference`, folder `video-style/creator-motion/`, for scheduled runs that don't have this skill.

## Workflow
1. **Content.** Learn the project from its repo (README, PROGRESS.md, specs, media/ screenshots, live link) or from Rayyan. Write punchy beats: 2–6 key words per line; one yellow serif phrase per line at most; green only for money/growth numbers; red only for the wrong idea.
2. **Voiceover.** If Rayyan is present, ask for a script/voiceover and word timings as the brief says. If not (scheduled run), make a no-voiceover version timed from the on-screen words: hook under 2 s, something new every 0.5–1.5 s, takeaway held about 1.5 s, 15–40 s total.
3. **Storyboard.** If Rayyan is present, show a 6–10 panel storyboard page and wait for his OK. In an unattended run, save the storyboard page next to the video and continue.
4. **Build** one self-contained HTML from `reference.html`: replace TL, CUTS, PUNCH, SHAKE, FLASH, LEAK, PUSH, value curves, scene functions, SCENES, the chrome() label text and scoreSound. Keep slam, row, swipe, slamMarked, strike, scribble, handArrow, drawYaw, bubble, background, finishing and the compositor. Expose `window.seek`, `window.DURATION`, `window.scoreSound`, `window.SFX`; keep Load voiceover. Load Anton, Instrument Serif italic and Inter before the first draw. Pure function of t, seeded randomness, each frame < 50 ms. Phone sizes at 1280x720: statements ≥ 80 px, labels ≥ 28 px, key numbers ≥ 120 px.
5. **Proof shots** are code-drawn mockups of the project's real screens (browser, phone, dashboard) using the project's own name. Nothing that would pass as a real receipt, real message or real person; label illustrative figures as examples.
6. **Render MP4:** headless Chrome (Playwright), `window.seek(i / 30)` per frame → ffmpeg H.264 `-preset veryfast`, yuv420p; audio from `SFX.render(window.scoreSound, window.DURATION, 48000, { voiceover: false })` muxed in. Look at a few frames to check. A 1080x1920 vertical cut is welcome for social if it can be re-framed cleanly.
7. **Deliver:** commit the HTML, storyboard and MP4 to the project repo's `media/video/` on the branch that task uses; send the MP4 to Rayyan with SendUserFile.

## Mixing styles
For a mixed video, keep ONE player, one CM/SFX block and one timeline. Typical mix: a Creator Motion hook and takeaway (slams, punch zoom, counter lock with boom), a Software Walkthrough product demo segment, and/or Clean Tech diagram beats. Join segments with this style's compositor cuts (whip, glitch, flash). Load every used style's fonts. Each segment keeps its own style rules; keep one continuous music bed.

## Rules
- Facts and numbers on screen must be true (real features, real counts, real prices like Pro Rs 399). No invented users, revenue, ratings or results.
- Few words on screen; Rayyan prefers short labels over sentences.
- Use the project's own name (it's Rayyan's); invent names for anything else. No real logos or brands.
