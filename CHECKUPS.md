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
