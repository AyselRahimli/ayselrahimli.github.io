# Browser testing and accessibility report

Run on 2026-12-09 against the production build (`npm run build && npm run preview`), Windows 11, Node 24, Playwright Chromium. Every result below came from a command that was actually executed. Raw output: `docs/qa-results.json` and `docs/lighthouse/*.json`.

| Check | Command | Result |
|---|---|---|
| Production build | `npm run build` | ✅ 23 pages, no warnings |
| TypeScript / Astro diagnostics | `npm run check` | ✅ 0 errors, 0 warnings, 0 hints. This check caught one real bug, now fixed: the CV's "(event cancelled)" note never rendered. |
| Lint | `npm run lint` | ✅ 0 problems |
| Internal links and anchors | `node scripts/check-links.mjs` | ✅ 626 links, 0 broken |
| External links | same | ✅ all 200, except LinkedIn (HTTP 999, blocks automated requests; checked manually as a valid profile URL) |
| Layout at 390 / 820 / 1440 px | `npm run qa` (16 pages × 3 viewports) | ✅ 48/48: no horizontal page overflow, no broken images, exactly one `<h1>` per page, no console errors |
| Accessibility (axe-core, WCAG 2.1 A/AA) | `npm run qa` (mobile and desktop) | ✅ 0 violations. The first run found low-contrast code comments (Shiki theme); switched to `github-light-high-contrast`. |
| Lighthouse (home, multi-agent case study, publications) | `lighthouse@12`, simulated mobile | ✅ Performance 98 / 100 / 100 · Accessibility 100 · Best practices 100 · SEO 100. LCP 1.5–2.0 s, CLS ≤ 0.035, TBT 0 ms |
| Privacy scan of `dist/` | grep for phone, address, IDs, GPA, contract details, session IDs, placeholder values | ✅ none found. Two earlier hits were false positives: a CSS `90%` and random bytes inside a compressed image. |

## Notes

- **Lighthouse variance.** An earlier run, while the machine was busy with downloads and background tasks, scored performance 69–72. A bare HTML control page scored 73 in the same conditions, so that run measured the machine, not the site. After deploying, re-check with PageSpeed Insights.
- **Diagrams on small screens.** Wide SVG diagrams scroll horizontally *inside their framed figure* (keyboard-focusable, labelled) rather than shrinking text to an unreadable size. The page itself never scrolls sideways.
- **No JavaScript** ships to the browser. The mobile menu is a native `<details>` element, which is keyboard-operable.
- **Accessibility features:** skip link, visible focus rings, `aria-current` on navigation, labelled landmarks, `role="img"` with `<title>` and `<desc>` on every diagram, alt text on every image, `prefers-reduced-motion` respected, and text contrast of at least 5.2:1 everywhere.
- **Not tested:** Safari and Firefox engines (only Chromium is installed), real screen readers, and the live GitHub Pages deployment (nothing has been published).

## Screenshots (`docs/screenshots/`)

Home, research, publications, talks, impact, CV and two case studies at mobile (390 px), tablet (820 px) and desktop (1440 px), plus the multi-agent diagram and the full multi-agent case study.
