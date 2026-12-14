# Final status — Rayyan's projects

Written by final-day run 1/2 (Tue Dec 15, 1:23 AM PKT). Run 2/2 (2:28 PM) reads this, finishes what's left and updates it.
Runs still due today: 2:00 AM Raynuc redesign + planner/habits · 6:19 AM and 11:19 AM check-ups · 7:00 AM TDS full stack · 2:28 PM final run 2/2.

## Projects

| Project | Status | Live / preview | Code / PR | What's left |
|---|---|---|---|---|
| **Raynuc Learning** (Next.js frontend + Laravel backend) | 🚧 redesign + day planner + habits run at 2:00 AM | Prod: raynuclearning.vercel.app (old `main`) · Preview: raynuclearning-git-claude-platform-rayyanceos-projects.vercel.app (Vercel login) | [raynuclearning PR #1](https://github.com/ceoraynuc/raynuclearning/pull/1) (mergeable, Vercel ✅) · [backendatraynuc](https://github.com/ceoraynuc/backendatraynuc) `main`, CI ✅ | Redesign (Khan Academy style), planner + habits, "3/3 integrate" never ran (usage limit Dec 10) |
| **MK Volunteers portal** | 🚧 89 ✅ / 17 🟡 / 3 ⬜ in TASKS.md | — (not deployed) | [frontendatmkv PR #4](https://github.com/ceoraynuc/frontendatmkv/pull/4) · [backendatmkv PR #1](https://github.com/ceoraynuc/backendatmkv/pull/1) — both mergeable, CI ✅ | 🟡: roles middleware, uploads, validation, cookies, pagination, a11y/responsive pass, tests (component + E2E), Vercel/Atlas/monitoring setup. **Secrets were committed in git (T0.2)** |
| **The Delegate Suite (TDS)** | ❌ full-stack build not started (runs 7:00 AM) | tds-two-zeta.vercel.app (old prototype) | branch `claude/full-stack` (to be created) | Everything in that run's prompt |
| **Kharcha Kro** (Flutter) | ❌ not on GitHub | — | [kharchakro](https://github.com/ceoraynuc/kharchakro) is still "Initial commit" | App exists only in Rayyan's `kharchakro.bundle` (Dec 8). Needs Rayyan to push it (below); then CI builds the APK |
| **UZMIYA 3D store** | ✅ code done, ❌ live site 404 | ceoraynuc.github.io/uzmiya-3d (after Pages is on) | [uzmiya-3d](https://github.com/ceoraynuc/uzmiya-3d) `main`, deploy ✅ | Rayyan: switch on Pages |
| **TCF tribute** (unofficial) | ✅ rounds 3 + 4 on `main` (Dec 15 1:19 AM check-up), deploy ✅, ❌ live site 404 | ceoraynuc.github.io/tcf-web (after Pages is on) | [tcf-web](https://github.com/ceoraynuc/tcf-web) | Rayyan: switch on Pages; ask TCF before using its logo publicly; add his other universities in `src/data/story/rayyan.ts` |
| **Portfolio** | 🚧 2 PRs open | ceorayyan.netlify.app (old `main`) · PR #1 preview: deploy-preview-1--ceorayyan.netlify.app | [PR #1 redesign](https://github.com/ceoraynuc/portfolio/pull/1) (mergeable) → [PR #2 all projects + games](https://github.com/ceoraynuc/portfolio/pull/2) (base = PR #1 branch) | Merge #1, then #2. Add games 7–10 to `src/lib/data.ts` when they exist |
| **Android games** | 🚧 5 ✅, game 6 🚧, games 7–10 ❌ | — | [android_games_phase](https://github.com/ceoraynuc/android_games_phase) `main`, CI ✅ | Movement/physics fix (GTA/RDR research) for all games, finish game 6, build 7–10, diversity audit of all 10 |

## Games

| # | Game | Status | APK |
|---|---|---|---|
| 1 | Lava Escape 3D | ✅ v4 | [release](https://github.com/ceoraynuc/android_games_phase/releases/tag/01-lava-escape-3d) |
| 2 | Ball Run 3D | ✅ v2 | [release](https://github.com/ceoraynuc/android_games_phase/releases/tag/02-ball-run-3d) |
| 3 | Floor Is Disappearing | ✅ | [release](https://github.com/ceoraynuc/android_games_phase/releases/tag/03-floor-is-disappearing) |
| 4 | Mini Golf World | ✅ | [release](https://github.com/ceoraynuc/android_games_phase/releases/tag/04-mini-golf-world) |
| 5 | Tower Climber | ✅ | [release](https://github.com/ceoraynuc/android_games_phase/releases/tag/05-tower-climber) |
| 6 | Treasure Island | 🚧 playable, CI ✅, 64 s video | [release](https://github.com/ceoraynuc/android_games_phase/releases/tag/06-treasure-island) |
| 7–10 | Crazy Parking 3D, Zombie Survival Arena, Object Hunter, Mini Supermarket Tycoon | ❌ not built (nightly runs Dec 10–14 hit the usage limit) | — |

Not done anywhere yet: the 14 Dec movement/physics fix (no walking through blocks, no running on water, walk looks like a walk, legs don't cross) in games 1–6, and `docs/MOVEMENT_RESEARCH.md`.

## Done in run 1/2 (this run)
- Portfolio: branch `claude/portfolio-projects` from the latest redesign, PR #2. 9 featured projects (ranked), a new **Games** scene with the 6 built games + APK links, a "more work" list. Build, type-check, Playwright 1440x900 + 390x844: 0 console errors, no overflow. Media in `media/projects/` (screenshots + 38 s video).
- TCF rounds 3 + 4: verified build + interaction checks (0 errors); the 1:19 AM check-up pushed the same change to `main` first, so mine was dropped.
- Tried to switch on GitHub Pages for uzmiya-3d and tcf-web: blocked for scheduled runs.

## Rayyan's to-do (only he can do these)
1. **Merge PRs in this order:** portfolio #1 → portfolio #2 · raynuclearning #1 (after the 2 AM redesign lands) · frontendatmkv #4 + backendatmkv #1 · tds `claude/full-stack` PR (after the 7 AM run).
2. **Switch on GitHub Pages** for `uzmiya-3d` and `tcf-web`: Settings → Pages → Deploy from a branch → `gh-pages` / root.
3. **Kharcha Kro:** in a folder with `kharchakro.bundle`: `git clone https://github.com/ceoraynuc/kharchakro && cd kharchakro && git pull ../kharchakro.bundle main --allow-unrelated-histories && git push origin main`.
4. **MKV secrets:** rotate every secret that was in `config/.env.development` / `.env.production` (DB URI, JWT secrets, email password), then remove the files from git.
5. **Raynuc Learning live:** host the Laravel backend (Railway/Render/VPS, see backendatraynuc README), set an AI key (Ollama or a free hosted model), then in Vercel set `NEXT_PUBLIC_API_URL`; CORS + Sanctum domains on the backend.
6. **Netlify:** after merging portfolio PRs, check the build (`npm run build`, publish `out`).
7. **TDS:** Postgres (Neon/Supabase), Vercel env vars, payment gateway merchant account, SMS provider.
8. **TCF:** ask TCF for permission before sharing the site with its logo.

## For run 2/2 (2:28 PM)
- Re-check what the 2:00 AM (Raynuc), 1:21 AM (games) and 7:00 AM (TDS) runs actually delivered; fix red CI first.
- Portfolio PR #2: add any new games / TDS screenshots that landed today; keep scroll + snap, R logo, no sound.
- Walkthrough video of every app (real captures) as its prompt says.
- MKV 🟡 items if time allows (roles middleware T2.6 is the quickest).
