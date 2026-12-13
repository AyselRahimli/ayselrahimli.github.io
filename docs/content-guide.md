# Editing content

You never need to touch components to update the site. Edit files in `src/content/`, run `npm run dev` to preview, and commit. The build fails with a clear message if a required field is missing or misspelled.

## Add a news item: `src/content/news.yaml`

```yaml
- id: qai-doi                 # unique, lowercase
  date: '2026-12'             # YYYY, YYYY-MM or YYYY-MM-DD; only dates you can evidence
  text: 'IEEE QAI 2026 proceedings published (DOI 10.1109/…).'
  href: '/publications/#qai-2026-sp-hqnn'   # optional
```
Order is automatic, newest first. The homepage shows the latest six.

## Add or update a publication: `src/content/publications.yaml`

Key fields: `type` (`full-paper`, `short-paper`, `poster`, `journal-article`, `student-paper`, `preprint`) and `status` (`accepted`, `published`, `presented`, `under-review`, `in-preparation`). When the QAI DOI is issued, add `doi: '10.1109/…'`, change `status` to `published`, and set `verified: true`, which adds ScholarlyArticle structured data. `selected: true` puts an entry on the homepage. Put a PDF in `public/papers/` and set `pdf: '/papers/file.pdf'` **only if redistribution is permitted**.

## Add a talk: `src/content/talks/<slug>.md`

```markdown
---
title: 'Exact talk title'
event: 'Event name'
date: '2027-03-14'
location: 'City, Country'
kind: talk            # talk | keynote | panel | workshop | poster | interview
status: delivered     # delivered | scheduled | accepted. Future dates always display as "Upcoming".
summary: 'One or two sentences.'
links:
  - { label: 'Slides', href: 'https://…' }
photos:
  - src: '../../assets/photos/deepsec-2026-stage.jpg'
    alt: 'Aysel Rahimli presenting on stage at DeepSec 2026'
    caption: 'DeepSec 2026, Vienna.'
    credit: 'Photo: DeepSec'
---
Optional longer description.
```

## Add photos

1. Put the original in `_private/photos/` (kept out of git).
2. Copy a web version (around 2000 px on the long side, JPG) to `src/assets/photos/`. Astro produces responsive WebP sizes automatically.
3. Reference it from a talk (`photos:`) or a project (`cover:`), with real `alt` text.
4. Record it in `docs/image-manifest.md`: source URL, event, date, caption, permission.

## Add a project

Create `src/content/projects/<slug>.md`, or `.mdx` if you need diagrams or components. Required: `title`, `summary`, `period`, `status`. Set `caseStudy: true` for a full case study, `featured: true` and `order` to place it on the homepage. Use `context:` to credit a course or tutorial, and `confidential:` for employer-restricted work.

## Awards and experience

Edit `awards.yaml` and `experience.yaml`. Awards need a `category` (`fellowship`, `scholarship`, `competition`, `team-grant`, `startup-investment`, `recognition`) and a `scope` (`individual` or `team`). The Impact page groups them so personal and team funding never get added together.

## Site-wide settings: `src/lib/site.ts`

Name, role, tagline, intro, email, profile links (add `scholar` once you have a Google Scholar profile) and `cvPdf`. To publish a CV PDF, place the approved file at `public/cv/Aysel_Rahimli_CV.pdf` and set `cvPdf: '/cv/Aysel_Rahimli_CV.pdf'`.
