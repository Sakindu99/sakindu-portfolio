# Sakindu Nivein Rathnasiri | Personal Portfolio

A responsive, editorial portfolio presenting my work across Data Science, software development, Oracle Fusion Cloud, enterprise integrations, and AI research.

The website brings together professional experience at MAS Intimates and AperionTech, featured projects and case studies, research, education, technical skills, achievements, interests, and contact information.

[GitHub profile](https://github.com/Sakindu99) · [LinkedIn](https://www.linkedin.com/in/sakindu-rathnasiri-551395249/)

## Technology stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 16, App Router, static export |
| UI | React 19 and TypeScript |
| Styling | Tailwind CSS 4 and custom responsive CSS |
| Typography | Playfair Display and DM Sans, loaded with `next/font/google` |
| Illustration | Inline SVG and CSS animation |
| Testing | Playwright and axe-core accessibility checks |
| Deployment | Vercel, with support for other static hosts |

The exact dependency versions are recorded in `package-lock.json`. Node.js **24.x** is specified in `package.json` and `.nvmrc`.

## Features

- Editorial hero and an animated illustration of data, software, and research.
- Light and dark themes, system preference support, and saved theme selection.
- Professional experience and anonymized Oracle Fusion/OIC and MAS automation case studies.
- Ten projects with category filters and accessible case-study dialogs, including the LuminaLearn MERN institute management team project.
- Source links for TrustRAG and Global AQI, with a separate TrustRAG code link in the research section.
- TrustRAG research with the **accepted** IEEE ICAC 2026 paper, its reported findings and limitations, and my separate Component 4 work on retrieval attribution and evidence grounding.
- Completed SLIIT Data Science degree and ongoing University of Peradeniya Computer Science studies, plus Kingswood College, Kandy education and examination results.
- A personal SN header logo with light and dark variants, supplied company logos, transparent education logos, technical skills, and personal interests.
- Responsive desktop, tablet, and mobile layouts; keyboard navigation; reduced-motion support.
- Email, GitHub, and LinkedIn contact links.

This is a static website. It needs no database, backend service, API key, or runtime secret. Project descriptions explain work completed elsewhere; the portfolio does not connect to enterprise systems or execute those projects.

## Run locally

Install Node.js 24.x and npm, then:

```sh
git clone https://github.com/Sakindu99/sakindu-portfolio.git
cd sakindu-portfolio
npm ci
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000).

`npm ci` uses the committed lockfile and the public npm registry. Internet access is required to install packages and for the first build to download the configured Google Fonts. Fonts are subsequently served as local assets in the production export.

## Production build and checks

```sh
npm run build
npm run check:content
npm run check:assets
npm run typecheck
npm run preview
```

`npm run build` runs `next build`, checks TypeScript, and exports the website to **`out/`**. `npm run preview` and `npm start` serve that static output locally at `http://127.0.0.1:3000`. A separate `next export` command is not needed.

For browser checks, stop any manually started preview server if you want Playwright to manage its own server, then run:

```sh
npx playwright install chromium
npm test
```

Run `npm run build` before the tests. Playwright starts the production preview automatically, or reuses a server already listening on port 3000 outside CI. On Linux CI, use `npx playwright install --with-deps chromium` to install browser dependencies too.

The suite covers responsive layouts, font loading, section anchors, navigation, project filters, dialog keyboard behavior, theme switching and persistence, logo loading, artwork loops, reduced motion, and automated accessibility checks. Reports and screenshots are ignored by Git. To use an already installed Microsoft Edge instead of bundled Chromium, set `PLAYWRIGHT_BROWSER_CHANNEL=msedge` in the test environment.

## Deploy to Vercel

1. Sign in to Vercel and choose **Add New → Project**.
2. Import **`Sakindu99/sakindu-portfolio`**. Grant the Vercel GitHub integration access to this repository if prompted.
3. Use these settings and click **Deploy**:

| Setting | Value |
| --- | --- |
| Framework Preset | **Next.js** |
| Root Directory | Repository root (`./`) |
| Install Command | `npm ci` |
| Build Command | `npm run build` |
| Output Directory | **Default; leave Override disabled** |
| Node.js Version | **24.x** |
| Production Branch | **main** |
| Required environment variables | **None** |

`vercel.json` records the framework, installation command, and build command. Vercel detects Next.js static exports automatically; do not override its output directory to `out` or `.next`. The local static artifact is still `out/`. See [Vercel's output-directory guidance](https://github.com/vercel/vercel/blob/main/errors/now-next-routes-manifest.md), [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports), and [supported Vercel Node.js versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions).

After the repository is connected, pushes to `main` trigger production deployments and pull requests can receive preview deployments. No server start command is required on Vercel.

### Domain and search metadata

The metadata origin uses `NEXT_PUBLIC_SITE_URL` when provided, otherwise Vercel's `VERCEL_PROJECT_PRODUCTION_URL`, with a localhost fallback for development. These are public URLs, not secrets. `.env.example` documents the optional custom-domain override. If necessary, enable access to Vercel system environment variables in the project's environment settings.

The existing `robots: { index: false, follow: false }` preference is retained in `src/app/layout.tsx`. When ready for search engines to index the public website, change that setting to `index: true, follow: true` and redeploy. This setting does not make a public deployment private; use Vercel's access controls if access restriction is required.

## Project structure

```text
public/
  icon.svg                  Portfolio favicon
  logos/                    Personal, company, and education image assets
scripts/
  check-assets.mjs          Exported asset and route validation
  check-content.mjs         Content, links, and font checks
  serve.mjs                 Local static production preview
src/
  app/                      Pages, metadata, and styles
  components/               Navigation, artwork, education, themes, projects
  content/portfolio.ts      Typed portfolio content
  lib/theme.ts              Theme preference and prepaint initialization
tests/                      Playwright and accessibility checks
.env.example                Optional public URL configuration
.gitignore                  Generated-file and sensitive-file exclusions
next.config.ts              Static-export configuration
package-lock.json           Reproducible npm dependency versions
playwright.config.ts        Browser-test and preview configuration
vercel.json                 Vercel build configuration
```

## Maintain the portfolio

Edit `src/content/portfolio.ts` to update career information, projects, skills, education, and contact links. Shared components live in `src/components/`. Layout styles are in `src/app/globals.css`; dark-theme adjustments are in `src/app/themes.css`.

Playfair Display supplies the heading weights 700 and 900, plus 700 italic. DM Sans supplies body and interface weights 300, 400, 500, and 600. These fonts and the existing artwork, layout, and theme behavior are part of the portfolio's design.

Unconfirmed résumé and publication links remain empty and are omitted from the interface. Confirm official degree titles, employment details, and research publication status before changing them. Do not describe an accepted paper as published or indexed without confirmation.

## Privacy and assets

Only public portfolio content belongs in this repository. Enterprise case studies remain anonymized. Do not commit client names, internal datasets, private endpoints, credentials, referee details, confidential screenshots, or the original private briefing documents and résumé.

`.gitignore` excludes dependencies, build output, environment files other than the blank example, local hosting state, common key and credential files, logs, archives, and test artifacts. Ignore rules cannot detect a secret pasted into a source file, so review staged changes before every push.

The supplied institution and employer logos remain the property of their respective owners and identify education and professional experience. Project illustrations are conceptual artwork, not confidential product screenshots. No third-party logo rights or general reuse license are granted by publishing this repository.
