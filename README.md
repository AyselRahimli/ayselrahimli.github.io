# Aysel Rahimli: research portfolio

Static research portfolio built with [Astro](https://astro.build) 7, TypeScript and Tailwind CSS 4. It produces plain HTML and CSS with no client-side framework, no tracking and no backend, and deploys to GitHub Pages.

## Local development

Requires Node.js ≥ 22.23.4.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # production build → dist/
npm run preview    # serve dist/ locally
```

Quality checks:

```bash
npm run check                 # TypeScript + Astro diagnostics
npm run lint                  # ESLint
npm run test:links            # internal links/anchors + external URLs (after build)
npm run preview & npm run qa  # Playwright: screenshots, overflow, broken images, axe accessibility
npm run og                    # regenerate public/og/default.png
```

## Project structure

```
src/
  content/              ← all editable content (see docs/content-guide.md)
    research/*.md       research themes
    projects/*.md(x)    case studies and project entries
    talks/*.md          talks, panels, posters
    publications.yaml   papers and posters
    news.yaml           news timeline
    awards.yaml         fellowships, scholarships, competitions, grants
    experience.yaml     professional experience and education
  content.config.ts     schemas for all of the above
  components/           layout pieces and SVG diagrams
  pages/                routes
  lib/site.ts           name, links, email, navigation
public/                 favicon, Open Graph image (and CV PDF once approved)
scripts/                QA, link-check and OG-image scripts
docs/                   verification report, guides, QA results, screenshots
_private/               SOURCE DOCUMENTS: git-ignored, never published
```

## Deployment (GitHub Pages)

1. Create a repository named **`ayselrahimli.github.io`** under the `AyselRahimli` account. A user site serves at the domain root.
2. Push this project to its `main` branch. **Check `git status` first: `_private/` must not appear.**
3. In the repository go to **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Each push to `main` runs `.github/workflows/deploy.yml`: type check, lint, build, internal link check, deploy.

To publish from a repository with a different name (a project site, served at `https://ayselrahimli.github.io/<repo>/`), add the repository variable `BASE_PATH=/<repo>` under Settings → Secrets and variables → Actions → Variables. Internal links in components follow the base path. Links written inside Markdown content use root paths (`/projects/…`), so a project site would need those updated. A user site or custom domain needs no change.

## Custom domain (ayselrahimli.com): only after ownership is confirmed

1. Buy or confirm the domain with a registrar.
2. DNS records at the registrar:
   - Apex `ayselrahimli.com`: four `A` records → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (optionally `AAAA` → `2606:50c0:8000::153`, `…8001::153`, `…8002::153`, `…8003::153`).
   - `www`: `CNAME` → `ayselrahimli.github.io`.
3. Verify the domain for your GitHub account (Settings → Pages → Verified domains) to prevent takeover.
4. In the repository: Settings → Pages → Custom domain → `ayselrahimli.com`, save, wait for the DNS check, then tick **Enforce HTTPS** (certificate issuance can take up to 24 hours).
5. Set the repository variable `SITE_URL=https://ayselrahimli.com` so canonical URLs, the sitemap and Open Graph tags use the new domain. Optionally add `public/CNAME` containing `ayselrahimli.com`; with Actions-based deployment the Settings field is what counts.
6. The old `ayselrahimli.github.io` address then redirects to the custom domain automatically.

## Privacy and content rules

- Every claim is tracked in [`docs/content-verification.md`](docs/content-verification.md). Update it when content changes.
- Never put CVs, transcripts, contracts, recommendation letters or raw photos anywhere except `_private/`.
- Accepted ≠ presented ≠ published. Future events must be marked as upcoming (the talks page does this automatically from the date).
