# Check-up log (Dec 14–15, 2026)

## Check-up 1/5 — Mon Dec 14, 3:19 PM PKT

**Root cause of most gaps:** many scheduled runs since Dec 9 stopped in the first minute with
`USAGE_LIMIT_REACHED`, so their work never started.

### Missing / broken
| Item | State |
|---|---|
| Nightly games Dec 10–14 (1:21 AM) | ❌ all stopped by usage limit. Repo last change Dec 9 (Game 5 Tower Climber). Games 6–10 not built. |
| Games diversity audit (Dec 10) | ❌ stopped by usage limit |
| Raynuc Learning 3/3 (Dec 10) | ❌ stopped by usage limit (1/3 backend ✅ on main, 2/3 frontend ✅ PR #1, Vercel preview green) |
| Dec 13 check-up 2 | ❌ stopped by usage limit |
| Portfolio: all projects + games (Dec 14 10:23 AM) | ❌ stopped by usage limit; branch claude/portfolio-projects does not exist |
| Kharcha Kro | ❌ not on GitHub. Dec 8 run built it (43 tests) but push was refused; Rayyan got `kharchakro.bundle`. Repo still "Initial commit", no APK. |
| TCF site | ⚠️ was never on ceoraynuc/tcf-web (only on portfolio branch claude/tcf-web-handoff). Round 3 source only in project doc. |
| UZMIYA live site | ⚠️ 404: GitHub Pages is not switched on (`has_pages: false`) although deploy to gh-pages succeeds |
| MKV (both repos), backendatraynuc, android_games_phase CI | ✅ last runs green |
| Portfolio redesign PR #1 | ✅ Netlify preview loads, no console errors (1440x900, 390x844) |

### Fixed this run
- tcf-web: merged the TCF site (round 2, with media) onto `main`, build passes, headless test 0 console errors / no overflow at both sizes. Deploy workflow switched to the gh-pages branch (same as uzmiya-3d) so CI is green before Pages is on.

### Still broken / for next check-up
- Rayyan must switch on Pages for **uzmiya-3d** and **tcf-web**: Settings → Pages → Deploy from a branch → `gh-pages` / root. (API for Pages is blocked for scheduled runs.)
- Kharcha Kro: push the Dec 8 bundle (`git pull kharchakro.bundle main && git push`), or a run must rebuild it.
- TCF round 3 (globe, Karachi map, reels, light donate card, new footer) is in project doc `claude/tcf-web-src-latest.tar.gz.b64`, not yet on main.
- Games 6–10, diversity audit, Raynuc 3/3, portfolio projects page: left for final-day runs (Dec 15 12:23 AM, 1:21 AM, 2:28 PM) — this run stayed light to save usage for them.

## Check-up 2/5 — Mon Dec 14, 8:19 PM PKT

### Missing / broken
| Item | State |
|---|---|
| Rebuild chain (Rayyan's request, 3:41 PM) | ❌ its first run errored in 18 s (10:47 UTC) before making its safety-net, so the chain is dead. This check-up tried to recreate it for 4:41 AM; the scheduler blocked the action. |
| Game 6 Treasure Island | 🚧 loop 1 pushed 11:26 UTC: sim 4/4, headless test ok:true, CI green, APK release exists. README still said ⏳, no media/. |
| Games 7–10, diversity audit | ❌ not built |
| Kharcha Kro | ❌ unchanged: repo still "Initial commit". Source exists only in Rayyan's `kharchakro.bundle` (Dec 8). Push access now OK (admin), Flutter downloads reachable, so a run could push it if given the bundle. |
| TCF round 3 | ⚠️ still only in project doc `claude/tcf-web-src-latest.tar.gz.b64` (too big to move to disk from a run). Main has round 2. |
| UZMIYA + TCF live sites | ❌ 404, Pages still off (API blocked for runs; Rayyan must switch it on). |
| Portfolio | ✅ main + PR #1 preview load, 0 console errors at 1440x900 and 390x844 |
| Raynuc Learning `claude/platform` | ✅ redesign + demo mode pushed today, Vercel preview green |
| MKV, backendatraynuc CI | ✅ green |

### Fixed this run
- android_games_phase: Game 6 README row → 🚧 with APK link; CI screenshots (13) copied to `games/06-treasure-island/media/`. Tonight's 1:21 AM game run will now continue Game 6 instead of starting over.

### Still broken / for next check-up
- Games 7–10 + diversity audit: only the nightly 1:21 AM run is left to build games (one per run).
- Kharcha Kro push, Pages switch-on for uzmiya-3d and tcf-web: need Rayyan.
- TCF round 3 onto main.
