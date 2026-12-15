# Hosting (git import, no settings needed)

Next.js with `output: 'export'`: `npm run build` writes a static site to `out/`.

| Host | How | Settings |
|---|---|---|
| **Vercel** | Add New → Project → import `ceoraynuc/portfolio` → Deploy | none (`vercel.json`, output `out`) |
| **Netlify** | Import from Git | none (`netlify.toml`, publish `out`) |
| **Railway** | New Project → Deploy from GitHub repo | none: `npm run build`, then `npm start` serves `out` on `$PORT`. Settings → Networking → Generate Domain |
| **Wasmer** | Deploy → Import from GitHub | none (`package.json` at the root; `Staticfile` says `root: out`) |
| **Render** | New → Static Site | build `npm run build`, publish `out` |

Local: `npm ci && npm run build && npm start` → http://localhost:3000
