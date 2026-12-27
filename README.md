# DevLaunch — Official Website

**Discover. Install. Learn. Build.**

The public website for **DevLaunch**, a Windows-first IT and engineering career launch platform for beginners and students. This repository contains the website only. The DevLaunch desktop application is a separate project and its source code is not part of this repository.

- Framework: Next.js 16.4.6 (App Router, server components, React 19, TypeScript)
- Styling: Tailwind CSS v4
- Motion: Motion for React (`motion/react`)
- Icons: Lucide
- Hosting: Vercel-ready, and currently published on the Freebuff Sites host (Cloudflare Workers via OpenNext)
- Release data: GitHub Releases API (server-side)

> Next.js is pinned to **16.4.6**. The Freebuff Sites host builds with `@opennextjs/cloudflare` 1.20.12, which fails at runtime on Next.js 16.5.x (`load-manifest.external.js` error). Next 16.4.6 runs correctly there. On Vercel you may upgrade Next.js freely.

## Live deployment

| Environment | URL |
| --- | --- |
| GitHub repository | <https://github.com/Abdul-Mohiz07/devlaunch-web> (public; pushed) |
| Production (published) | <https://devlaunch-s54rp1.freebuff.site> |
| Preview | <https://devlaunch-s54rp1-preview.freebuff.site> |
| Vercel (production) | <https://devlaunchweb.vercel.app> |

No custom domain is connected. A name such as `devlaunch.app` is only a suggestion and is not owned by this project. The production build on the Sites host reads `NEXT_PUBLIC_SITE_URL` from `.env.production` (not committed). On Vercel, set the same value as an environment variable instead.

To redeploy on the Sites host, run the build helper (`prepare_next` in the Freebuff Sites panel, or re-publish from the Sites panel). The generated `freebuff.*` files, `freebuff-sites-build/`, `.open-next/`, `.wrangler/` and `cache/` folders are ignored by Git.

---

## Quick start

```sh
npm install
npm run dev
```

Open `http://localhost:3000`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Production build (includes type checking) |
| `npm run start` | Serve the production build |
| `npm run typecheck` | Run `tsc --noEmit` |
| `npm run lint` | Run ESLint |

Copy `.env.example` to `.env.local` and fill in only the values you need. Every variable is optional: without configuration the site shows honest "not published yet" states instead of fake data.

---

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Home: animated hero, product stats, journey, feature bento, disciplines teaser, download CTA |
| `/features` | All ten features with illustrative visuals and deep-link anchors |
| `/disciplines` | Searchable, filterable discipline catalog (24 published entries) |
| `/how-it-works` | Scroll journey: Discover, Install, Learn, Build |
| `/download` | Release status, real installer link, SHA-256, install steps, requirements, release notes |
| `/docs` | Documentation overview |
| `/docs/getting-started` | What DevLaunch is, choosing a discipline, tool recommendations |
| `/docs/installation` | Download, install, SmartScreen, launch, uninstall |
| `/docs/hardware-compatibility` | Compatibility results, local vs cloud, RAM and GPU |
| `/docs/learning-roadmaps` | Stages, milestones, progress, skill gaps |
| `/docs/troubleshooting` | Startup, runtime, installation, PATH, backup and restore |
| `/faq` | 10 beginner questions with FAQ structured data |
| `/changelog` | Version timeline (live GitHub Releases or confirmed baseline) |
| `/privacy` | Privacy Policy |
| `/security` | Security information |
| `/contact` | Contact channels (only real, configured channels are shown) |
| `/api/release` | JSON release status used by the download page Retry button |
| `/og-image.png` | 1200×630 branded social sharing image (`public/og-image.png`) |
| `/sitemap.xml`, `/robots.txt` | SEO routes |

---

## Project structure

```
src/
  app/                  Routes, layouts, API route, metadata files
    globals.css         Tailwind theme, components, keyframes, reduced-motion rules
    layout.tsx          Root layout: fonts, navbar, footer, motion provider
    template.tsx        Short page entrance transition on navigation
    sitemap.ts robots.ts icon.svg
    api/release/route.ts
  components/
    motion/             Reveal, Stagger, TextReveal, Counter, Magnetic, ScrollProgress, SpotlightCard, MotionProvider
    site/               Navbar, Footer, Logo, SectionHeading, AmbientBackground
    home/               Hero, home sections
    features/           FeatureIcon, FeatureVisual, FeaturesShowcase
    disciplines/        DisciplineExplorer (search, category filters, animated grid)
    how/                Journey (sticky stage index, scroll tracking)
    download/           DownloadPanel (all release states, retry, copy checksum)
    faq/                FaqAccordion
    changelog/          ChangelogTimeline
    docs/               DocsSidebar, DocBlocks
    ui/                 ButtonLink, CopyButton
  config/site.ts        Public product facts, navigation, reported pre-release fallback
  config/screenshots.ts Paths and alt text for the real app screenshots
  data/                 disciplines.ts, features.ts, journey.ts, faq.ts, changelog.ts, docs-nav.ts
  lib/
    release-config.ts   Server-only env reader for release and contact settings
    releases.ts         GitHub Releases integration (server only)
    release-types.ts    Shared release types for client components
    seo.ts              Canonical URLs, Open Graph and Twitter metadata helpers
    utils.ts            Formatting helpers
```

---

## Environment variables

Set these in `.env.local` for local work and in **Vercel → Project → Settings → Environment Variables** for production. See `.env.example`.

| Variable | Public? | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public | Canonical site URL, without a trailing slash. Used by metadata, sitemap and robots. Recommended value: `https://devlaunchweb.vercel.app`. When unset on Vercel the build uses `VERCEL_PROJECT_PRODUCTION_URL`, which gives the same address. |
| `GITHUB_RELEASE_REPO` | Server | `OWNER/REPOSITORY` that publishes installers as GitHub Releases. Leave empty to show the honest pre-release state. |
| `GITHUB_RELEASE_CHANNEL` | Server | `stable` (default) or `prerelease`. `stable` never shows a release candidate as the stable download. |
| `GITHUB_TOKEN` | Secret (server) | Optional. Needed only for a private release repository or a higher GitHub API rate limit. Never prefix it with `NEXT_PUBLIC_`. |
| `CONTACT_EMAIL` | Server → rendered | Public contact email. Leave empty to hide email links. Never invent an address. |
| `GITHUB_ISSUES_REPO` | Server → rendered | `OWNER/REPOSITORY` that accepts bug reports and feature requests. |
| `NEXT_PUBLIC_FREE_DOWNLOAD` | Public | `true` shows "Free to download" in the hero. Keep `false` until the distribution terms confirm it. |
| `NEXT_PUBLIC_SIGNING_STATUS` | Public | `signed`, `unsigned` or `unconfirmed`. Controls SmartScreen guidance and security text. |
| `ANALYTICS_ENABLED` | Server | Reserved. No analytics code is loaded while it is `false` (the current state). |

> Never put a secret in a `NEXT_PUBLIC_` variable. Values with that prefix are shipped to every browser.

---

## Download system and release management

The download page is driven by real GitHub Releases. There are no hardcoded installer URLs and no invented version numbers.

### How it works

1. `src/lib/releases.ts` calls `GET https://api.github.com/repos/{GITHUB_RELEASE_REPO}/releases?per_page=50` on the server.
2. Drafts are ignored. A release is classified as **stable** only when GitHub marks it as a full release (`prerelease: false`) **and** its tag or name has no alpha/beta/rc/pre/preview/canary/nightly/dev hint. Everything else is a **release candidate**.
3. On the `stable` channel the featured download is `latestStable`. A release candidate can never become the stable download.
4. The installer asset is the asset named `DevLaunch-Setup-*.exe` (or the first `.exe`).
5. The SHA-256 checksum comes from the asset `digest` field that GitHub adds to uploaded assets, or from a `SHA256SUMS.txt` asset in the same release. If neither exists, the UI says "Not published for this release" — it never invents a hash.
6. Results are cached for 5 minutes (`revalidate: 300`). The Retry button calls `/api/release` with `no-store`.

### Download page states

| State | What visitors see |
| --- | --- |
| GitHub feed configured, stable release found | "Stable release", version, date, installer size, SHA-256 with copy button, working download button, release notes |
| GitHub feed configured, only pre-releases | "Stable release coming soon" plus a link to the pre-release GitHub page — never the stable button |
| `GITHUB_RELEASE_CHANNEL=prerelease` | Featured pre-release clearly labelled "Release candidate" with a pre-release warning |
| `GITHUB_RELEASE_REPO` empty | "The stable installer is not published yet" — shows only the reported v0.9.0 release-candidate facts, disabled button, no link |
| GitHub API error | Error panel with the reason and a Retry button; no guessed data |
| Release without an `.exe` asset | Disabled button and a link to the release page |

### Publishing a new DevLaunch installer

1. Push the installer to a public GitHub Releases repository (for example `OWNER/devlaunch-releases`). The desktop source code can stay private.
2. Create a release with a tag such as `v1.0.0`. Mark it **pre-release** for alpha/beta/RC builds and leave **pre-release unchecked** only for the final stable build.
3. Upload the installer asset and name it `DevLaunch-Setup-1.0.0.exe`. Wait for the upload to finish so GitHub attaches its SHA-256 digest.
4. Optional but recommended: add a `SHA256SUMS.txt` asset with one line per file: `<64-char-sha256>  DevLaunch-Setup-1.0.0.exe`.
5. Write release notes in the release body. They appear on the download page and changelog page automatically.
6. Publish the release. The website updates within 5 minutes (or immediately on Retry). No code change is needed.

### Connecting the website to the release repository

Set `GITHUB_RELEASE_REPO=OWNER/devlaunch-releases` (and `GITHUB_RELEASE_CHANNEL=stable`) in `.env.local` and in the hosting project. Leave `GITHUB_TOKEN` empty for a public repository.

---

## Deploying to Vercel

> Vercel was not connected from the build environment (no Vercel credentials). These steps take about two minutes once the repository is on GitHub.

1. Create the GitHub repository (see below) and import it at <https://vercel.com/new>.
2. Framework preset: **Next.js** (auto-detected). Build command `npm run build`, install command `npm install`.
3. Add the environment variables from the table above. At minimum set `NEXT_PUBLIC_SITE_URL` to the final production URL.
4. Deploy. Every push to the production branch (`main`) now deploys automatically.
5. Optional: add a custom domain in Vercel → Settings → Domains, then set `NEXT_PUBLIC_SITE_URL` to that domain and redeploy.

`vercel.json` is not required: Next.js is detected automatically. A custom domain such as `devlaunch.app` is only a suggestion; use the Vercel-provided URL when no domain is configured.

### First push to GitHub

The empty public repository <https://github.com/Abdul-Mohiz07/devlaunch-web> already exists and is set as `origin` in this folder. It only needs an authenticated push:

```sh
# With an authenticated git client (GitHub CLI, credential helper or SSH key):
git push -u origin main
```

Or with a fine-grained token that has *Contents: Read and write* on this repository:

```sh
git push -u origin main   # enter the token as the password when git asks
```

The desktop application repository is never used for this website.

---

## Updating the website

| Task | What to change |
| --- | --- |
| Publish a new desktop version | Publish a GitHub Release as described above. No website code changes. |
| Edit release notes | Edit the GitHub Release body. The site picks it up within 5 minutes. |
| Change which channel is featured | Change `GITHUB_RELEASE_CHANNEL` (`stable` or `prerelease`) and redeploy. |
| Add or edit a discipline | Edit `src/data/disciplines.ts` and commit. |
| Edit feature content | Edit `src/data/features.ts`; visuals live in `src/components/features/FeatureVisual.tsx`. |
| Edit FAQ answers | Edit `src/data/faq.ts` (the FAQ JSON-LD is generated from the same list). |
| Edit docs | Edit the page in `src/app/docs/…`; navigation lives in `src/data/docs-nav.ts`. |
| Enable email contact | Set `CONTACT_EMAIL` in the hosting project. A `mailto:` channel appears — no form is faked. |
| Enable GitHub issue contact | Set `GITHUB_ISSUES_REPO`. Issue links appear on the Contact page. |
| Claim free download | Set `NEXT_PUBLIC_FREE_DOWNLOAD=true` only after the distribution terms confirm it. |
| Set installer signing status | Set `NEXT_PUBLIC_SIGNING_STATUS=signed` or `unsigned`. |
| Update the reported pre-release facts | Edit `reportedRelease` in `src/config/site.ts` (display-only fallback used before a GitHub feed is connected). |

---

## Accessibility, motion and performance

- `MotionConfig reducedMotion="user"` plus CSS `@media (prefers-reduced-motion: reduce)` rules disable movement, orbiting icons, floating cards, gradients and the page entrance fade. Content stays fully readable.
- Animations use transforms and opacity. Orbit rings, floating cards and connection lines use CSS keyframes; there are no scroll event listeners that drive animation. Pointer parallax only runs on fine pointers and is spring-damped.
- Semantic landmarks (`header`, `nav`, `main`, `footer`), one `h1` per page, a skip link, visible focus rings, `aria-expanded`/`aria-controls` on the menu and FAQ accordion, `aria-pressed` on filters, `aria-live` status messages for search counts, copy feedback, download feedback and retry state.
- Fonts are bundled locally through the `geist` package (no third-party font requests). The dashboard, feature visuals and logo are HTML/CSS/inline SVG, and the social sharing image is a static PNG in `public/` (keeping image-generation WASM out of the serverless bundle). Real app screenshots are static PNGs in `public/screenshots/`.

---

## Facts to verify before launch

The desktop application source code and its changelog were not available while this website was built. The site therefore states only what the project brief confirms and marks uncertain items instead of guessing. Check these before you call the site final:

1. **Digital signing status** — currently `unconfirmed`. Set `NEXT_PUBLIC_SIGNING_STATUS` once known.
2. **Distribution terms / price** — the site makes no "free" claim until `NEXT_PUBLIC_FREE_DOWNLOAD=true` is set.
3. **Contact channels** — no email address or issue repository was provided. The Contact page shows an honest placeholder until `CONTACT_EMAIL` or `GITHUB_ISSUES_REPO` is set.
4. **Discipline catalog** — the desktop app supports about 45 disciplines; the website catalog publishes the 24 listed in the brief. Add the rest to `src/data/disciplines.ts`.
5. **Changelog details** — only v0.9.0 (release candidate, installer name and approximate size) and the planned v1.0.0 are confirmed. Earlier versions v0.4.0–v0.8.0 are listed without invented notes. Connect the GitHub Releases feed to publish real notes.
6. **Privacy and Security open items** — exact local data folder path, API key encryption scope (AES-256-GCM "where applicable"), full list of external endpoints, and whether any optional telemetry exists. Both pages list these in an "Open items to confirm" box.
7. **Real application screenshots** — three real app screenshots are used: Overview (home hero), Toolkits and Learning Roadmaps (features page and how-it-works journey). The files were copied from `docs/images/` on branch `feature/learning-1.1.0` of <https://github.com/Abdul-Mohiz07/devlaunch> into `public/screenshots/`. All other interface visuals are illustrative previews and are labelled as such.
8. **Release repository** — set `GITHUB_RELEASE_REPO` to the repository that will host the installers.

---

## Known limitations

- **GitHub push is complete.** The public repository <https://github.com/Abdul-Mohiz07/devlaunch-web> holds the full site on `main`.
- **Vercel deployment is live.** Production URL: <https://devlaunchweb.vercel.app>. GitHub auto-deploy connection status is not verified from this environment — confirm in the Vercel project settings.
- **Auto-deploy test:** a small test push was made to confirm Vercel redeploys on push to `main`. (Remove this line once verified.)
- Lighthouse was not run: no Chrome or Chromium binary exists in the build environment. Measured on the live production site: home HTML TTFB about 0.2 s, all 16 routes return HTTP 200, no console errors in the tested flows.
- Analytics are not implemented; `ANALYTICS_ENABLED` is reserved and no scripts load.
- Contact is link-based (`mailto:` and GitHub Issues). There is intentionally no contact form because no email provider is configured.
- The download page depends on the public GitHub API rate limit (60 requests per hour per IP without a token, cached for 5 minutes). Set `GITHUB_TOKEN` server-side if the site receives heavy traffic.

---

## License

The website code in this repository belongs to the DevLaunch project. No licence is granted for the DevLaunch name, logo or desktop application.

## Third-party logos

The technology logos orbiting the home-page hero (`public/tech/*.svg`) come from [devicon](https://github.com/devicons/devicon) (MIT) and [Simple Icons](https://simpleicons.org) (CC0). Each mark belongs to its owner and only indicates technologies used across the disciplines. A few very dark marks are recoloured for the dark background. `src/data/techLogos.ts` lists the library (56 logos); the hero shows 46 on desktop, 28 on tablet and 10 on mobile. Requested tools with no mark in either library (for example Power BI, Tableau, Excel, SolidWorks, Altium, dbt, ETABS, Proteus) are not shown.
