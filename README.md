# Wai Hyn Htun — Portfolio

Personal portfolio for a senior full-stack software engineer, live at
**https://kamkyi.github.io/portfolio/**.

Create React App, no UI framework, deployed to GitHub Pages by GitHub Actions. The design system is
"Paper & Phosphor": a modern-retro look with light and dark themes, editorial serif headings, IBM Plex
Sans/Mono, and restrained retro computing details (see `AGENTS.md`).

## Stack

- React 18 + `react-scripts` 5 (Create React App)
- Plain CSS design system in `src/styles.css` (all tokens in `:root` / `[data-theme]`)
- Bootstrap Icons and Google Fonts via CDN (loaded without blocking first paint)
- GitHub Actions → GitHub Pages (`.github/workflows/pages.yml`)

## Project structure

```text
src/
├── portfolioData.js          # ALL content: profile, experience, projects, skills, credentials
├── site.config.json          # site URL + GitHub username and dashboard settings
├── App.js                    # page composition
├── components/               # one file per section + shared primitives
├── lib/
│   ├── github-normalize.mjs  # pure GitHub helpers shared by the browser and the build script
│   ├── useGitHubData.js      # snapshot → live API → cache logic for the dashboard
│   └── env.js                # asset paths, theme, date helpers
└── styles.css
scripts/
└── fetch-github-data.mjs     # writes public/data/github.json before each build
public/
├── resume/Wai_Hyn_Htun_CV.pdf  # the CV offered for download
├── data/github.json            # GitHub snapshot (generated; committed as a fallback)
├── images/thumbs, images/large # optimized copies of certificate scans (originals untouched)
└── index.html                  # SEO, Open Graph, Schema.org Person, theme pre-paint script
```

## Everyday maintenance

**Update the CV:** replace `public/resume/Wai_Hyn_Htun_CV.pdf` (keep the file name, or change
`RESUME.file` in `src/portfolioData.js`), then update the matching text in `src/portfolioData.js`.
Every claim on the site should be traceable to the CV or a public repository.

**Change the GitHub account:** edit `github.username` in `src/site.config.json`. Nothing else is
hard-coded.

**Add a credential:** add the scan to `public/images/`, create a 640px thumbnail in
`public/images/thumbs/` and a 1600px preview in `public/images/large/`, then add an entry to
`CREDENTIALS`. On macOS:

```bash
sips -s format jpeg -s formatOptions 70 -Z 640  public/images/scan.jpg --out public/images/thumbs/scan.jpg
sips -s format jpeg -s formatOptions 72 -Z 1600 public/images/scan.jpg --out public/images/large/scan.jpg
```

## GitHub dashboard: how the data flows

1. **Build time:** `npm run build` runs the `prebuild` hook (`scripts/fetch-github-data.mjs`). It reads
   public GitHub data (profile, repositories, recent events, the contribution calendar and pinned
   repositories) and writes `public/data/github.json`. It never fails the build. If GitHub is
   unreachable it keeps the previous snapshot, and any section it could not refresh is listed in `stale`.
2. **In the browser:** the dashboard renders the snapshot immediately, then requests live profile,
   repository and event data from the public REST API (no token). Live responses are cached in
   `localStorage` for 30 minutes to stay within GitHub's 60 requests/hour unauthenticated limit.
3. **Labelling:** a badge always says whether the visitor sees **Live**, **Cached** or **Snapshot**
   data. If both sources fail, the section shows an explicit error state and invents no numbers.

No personal access token is required or used. If `GITHUB_TOKEN` is set in the environment, the build
script uses it for request headers only. It is never written to any file.

Refresh the snapshot manually with `npm run snapshot:github`, or skip it with `SKIP_GITHUB_SNAPSHOT=1`.

## Local development

```bash
npm ci
npm start          # dev server
npm test           # Jest tests (content guards + GitHub normalizers + dashboard fallbacks)
npm run build      # production build into build/
```

## Deployment

The existing workflow is unchanged: pushing to `main` runs `npm ci` → `npm run build` (including the
GitHub snapshot hook) → uploads `build/` to GitHub Pages. Repository settings: **Settings → Pages →
Source: GitHub Actions**.

`package.json` sets `"homepage": "https://kamkyi.github.io/portfolio"`, so all assets resolve under
`/portfolio/`. If the repository is renamed, update `homepage`, `siteUrl` in `src/site.config.json`,
and the canonical / Open Graph URLs in `public/index.html` and `public/sitemap.xml`.

### Other integrations kept as-is

- The contact form posts to the existing Cloudflare Worker in `telegram-worker/`. The bot token lives
  in the worker's environment and never appears in the site bundle.
- `api/portfolio-agent.js` and `vercel.json` belong to an optional Vercel deployment and are not used
  by the GitHub Pages site.

## License

MIT
