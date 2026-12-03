# Buchi-Dev

**Engineering ideas into digital realities.**

A dark-first developer portfolio with a filterable project archive, a technology constellation, a thesis research log, and keyboard-first site search. Built with Astro, React islands, strict TypeScript, Tailwind CSS, and Markdown content collections. There is no backend, contact form service, or database.

![Buchi-Dev homepage](docs/Buchi-Dev-Homepage.png)
## Open on Windows

1. Install **Node.js 24 LTS** if needed.
2. Extract the ZIP. Keep `dist/`, `scripts/`, and **Start Buchi-Dev.cmd** together.
3. Double-click the launcher and open **http://127.0.0.1:4185** in Chrome or Edge. Leave the terminal window open.
4. The prebuilt preview does not require `npm install`.

**Quick tour:** Press **Ctrl+K** (or **⌘K** on macOS), search for **VELORA**, and select its case study. Open **Tech Stack → PostgreSQL → Open filtered archive** to see TaskFlow. Try **Projects → School** for the Smart City project. Search for **quasar** in the command palette to find a hidden transmission.

## Case studies and scope

Eight entries: TaskFlow, ClientFlow CRM, PureTrack, VELORA, LearnSphere, LaundryFlow, Jollibee Smart City, and StayEase. Each project links to GitHub on its card and case-study page. Seven also link to their hosted demos and include a short walkthrough. TaskFlow has no public demo link. TaskFlow is full-stack despite the repository URL. The thesis page lists the expected research sections but does not invent a topic or findings. Review the descriptions and your individual contributions before sharing the portfolio publicly.

## Add your public details

- **Contact:** Edit `src/data/site.ts` and change the linked GitHub profile or add the email, LinkedIn, and résumé links you want public. Empty fields are hidden. If you add a local résumé, place the PDF in `public/` and set `resume: '/resume.pdf'`.
- **Projects:** Edit or add a Markdown file in `src/content/projects/`. Its filename determines the route. Use a unique rank, category, status, stack, summary, image path, and alt text. Optional `demo` and `repository` URLs are hidden if missing. Keep screenshots in `public/images/`. Set optional `cardImage` to a compressed archive thumbnail; otherwise the archive uses the main image.
- **Thesis:** The landing page is `src/pages/thesis.astro`. Replace its unpublished sections when the title, methodology, results, and resources are ready.
- **Brand:** The PNG/SVG wordmark is in `public/brand/`; the tab mark is `public/favicon.svg`. Keep the font licenses in `licenses/` if redistributing the source.
- **Data:** `src/data/explore.ts` contains reusable archive/command search rules. `src/components/` contains the React islands. The main portfolio and case-study text are in the generated HTML, with no hydration required to read them.

## Develop and verify

In PowerShell, open the extracted folder:

```powershell
npm.cmd ci
npm.cmd run dev
npm.cmd run check
npm.cmd test
npm.cmd run build
npm.cmd start
```

Use a second terminal for other commands while dev or preview is running. For browser testing, run the prebuilt preview with `npm.cmd start`, then:

```powershell
npx.cmd playwright install chromium
npm.cmd run test:browser
```

## Deploy the static site

Set the **SITE_URL** build environment variable to the final HTTPS origin. Astro uses it for canonical URLs, absolute Open Graph image URLs, and the generated sitemap. The local preview leaves it unset.

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node:** 24 LTS
- No rewrite to a catch-all app route is needed: project pages are rendered as their own HTML files and the build includes `404.html`.

See [Astro static Cloudflare deployment](https://docs.astro.build/en/guides/deploy/cloudflare/) and the [Astro sitemap integration](https://docs.astro.build/en/guides/integrations-guide/sitemap/). No public deployment or custom domain was connected from this delivery.

## Verification

Astro type checks and seven archive/search logic tests passed. Chromium checked all 15 route states at 320, 390, 820, and 1440px and exercised category and technology filters, mobile navigation, keyboard command search, reduced motion, and the thesis placeholder. Eight GitHub links and seven live-demo destinations were checked in both the archive and case studies. Automated axe checks passed on seven representative pages. The original v1.0.0 build was also checked with a local Lighthouse run and a test `SITE_URL`.
