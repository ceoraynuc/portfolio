---
name: pop-info-video
description: Make a "Pop Info" flat-vector illustrated story video (cosy cartoon scene drawn in code, one character with a big feeling, a teal idea bubble with a mascot and counter, dotted path and pin, iris wipes, toy-like sound) for Rayyan's projects, e.g. Raynuc Learning marketing, with optional Urdu voiceover and Urdu subtitles, rendered to MP4.
---

# Pop Info video

Use this skill when Rayyan asks for a cartoon / story / marketing video in the Pop Info style, or a scheduled task says to make one.

## Files
- `references/style-prompt.md`: the full style brief (look, palette, character, bubble, motion, sound, rules, storyboard step, render steps). Read it completely first. It is the ground truth.
- `references/reference.html`: the complete working reference animation (CM helpers, SFX kit, player, 680 x 383 design space with renderAt(), scenes, score). Build on it; keep the page, player, CM and SFX blocks unchanged.

The same files are in the GitHub repo `ceoraynuc/portfolio`, branch `docs/design-reference`, folder `video-style/pop-info/`, for scheduled runs that don't have this skill.

## Workflow
1. **Story.** One scene per idea, clear staging: setting → character reaction → the idea in the bubble → visual proof (path, arrow, chart) → iris closes. For a longer story, chain several scenes with iris wipes. Invent all characters and settings (no real people, brands, logos, mascots or packaging). The product mascot/icon in the bubble is original.
2. **Facts.** Numbers in the bubble must be real (e.g. the real question count from the database) or clearly framed as an example. Fictional stories must not read as real testimonials: mark them "fictional story" / "kahani" in small text, and don't promise outcomes (no "guaranteed admission").
3. **Language.** For Urdu: write the script in natural, simple Urdu; subtitles in Urdu script with a Nastaliq font bundled locally (e.g. Noto Nastaliq Urdu via @fontsource or a downloaded .woff2), right-to-left, large enough for phones (≥ 26 px in design space), timed to the lines. Keep on-screen labels short.
4. **Voiceover.** Rayyan's own recording is preferred. If a voiceover file is provided, get word/line timings (transcribe with Whisper if available, else align by line) and time the picture to it. If none is provided, make the no-voiceover version with subtitles, and deliver the script with line timings so he can record to it. Only use a TTS voice if Rayyan approves one and its licence allows commercial use.
5. **Storyboard.** If Rayyan is present, show a 6–10 panel storyboard page and wait for his OK. In an unattended run, save it next to the video and continue.
6. **Build** one self-contained HTML from `reference.html`: replace TL, the scene(s), the character and reactions, drawBubble contents, drawPath, the camera move and scoreSound. Keep renderAt() scaling, prog(), popS(), wobble(), blink(), the easings, rr(), dust, drawWipe, the parallax split and explainer(). Expose `window.seek`, `window.DURATION`, `window.scoreSound`, `window.SFX`; keep Load voiceover. Load Fredoka (500–700) and the Urdu font before the first draw. Pure function of t, seeded randomness, each frame < 50 ms.
7. **Sound:** soft and toy-like (pops, bloops, wooden taps, airy whooshes, one sigh), no chimes/bells/pings, light k.music bed, a short quiet moment before the payoff. With a voiceover, render effects with `{ voiceover: true }` and mix under the voice.
8. **Render MP4:** headless Chrome (Playwright), `window.seek(i / 30)` per frame → ffmpeg H.264 `-preset veryfast`, yuv420p; audio from `SFX.render(...)` muxed (and mixed with the voiceover if any). Also burn-in subtitles are already part of the canvas; optionally export an .srt. A 1080x1920 vertical version is welcome for social if it re-frames cleanly.
9. **Deliver:** commit HTML, storyboard, script (`.md` with Urdu lines + timings), .srt and MP4 to the project repo's `media/video/` on the branch that task uses; send the MP4 and script to Rayyan with SendUserFile.
