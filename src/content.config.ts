import { defineCollection, reference, type ImageFunction } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), href: z.string() });

/** Image paths are relative to the content file and resolved by Astro's image pipeline. */
const photo = (image: ImageFunction) =>
  z.object({
    src: image(),
    alt: z.string(),
    caption: z.string().optional(),
    credit: z.string().optional(),
    /** 'graphic' = poster or speaker card: shown whole, never cropped */
    kind: z.enum(['photo', 'graphic']).default('photo'),
  });

/* ── Research themes ───────────────────────────────────────────── */
const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: z.object({
    title: z.string(),
    question: z.string(),
    summary: z.string(),
    order: z.number(),
    /** established = existing work; emerging = early work; future = graduate-school direction */
    maturity: z.enum(['established', 'emerging', 'future']),
    projects: z.array(reference('projects')).default([]),
  }),
});

/* ── Projects & case studies ───────────────────────────────────── */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      short: z.string().optional(),
      summary: z.string(),
      period: z.string(),
      status: z.enum(['completed', 'ongoing', 'accepted', 'archived']),
      /** Full case-study page vs. compact entry in "other projects" */
      caseStudy: z.boolean().default(false),
      featured: z.boolean().default(false),
      order: z.number().default(100),
      role: z.string().optional(),
      context: z.string().optional(),
      recognition: z.string().optional(),
      themes: z.array(z.string()).default([]),
      methods: z.array(z.string()).default([]),
      collaborators: z.array(z.string()).default([]),
      links: z.array(link).default([]),
      cover: photo(image).optional(),
      /** Diagram used as the card visual when there is no cover photo */
      thumb: z.enum(['agents', 'fiber', 'circuit', 'gpt', 'pipeline']).optional(),
      confidential: z.string().optional(),
    }),
});

/* ── Publications ──────────────────────────────────────────────── */
const publications = defineCollection({
  loader: file('./src/content/publications.yaml'),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()),
    venue: z.string(),
    venueShort: z.string().optional(),
    location: z.string().optional(),
    year: z.number(),
    type: z.enum(['full-paper', 'short-paper', 'poster', 'journal-article', 'student-paper', 'preprint']),
    status: z.enum(['accepted', 'published', 'presented', 'under-review', 'in-preparation']),
    statusNote: z.string().optional(),
    abstract: z.string().optional(),
    doi: z.string().optional(),
    url: z.string().optional(),
    pdf: z.string().optional(),
    bibtex: z.string().optional(),
    project: z.string().optional(),
    selected: z.boolean().default(false),
    /** Internal: has the citation metadata been confirmed against an official source? */
    verified: z.boolean().default(false),
  }),
});

/* ── Talks & media ─────────────────────────────────────────────── */
const talks = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/talks' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      event: z.string(),
      date: z.string(),
      location: z.string(),
      kind: z.enum(['talk', 'keynote', 'panel', 'workshop', 'poster', 'interview']).default('talk'),
      /** delivered = took place; scheduled = future; accepted = not yet confirmed as delivered */
      status: z.enum(['delivered', 'scheduled', 'accepted']),
      summary: z.string(),
      links: z.array(link).default([]),
      photos: z.array(photo(image)).default([]),
      featured: z.boolean().default(false),
    }),
});

/* ── News timeline ─────────────────────────────────────────────── */
const news = defineCollection({
  loader: file('./src/content/news.yaml'),
  schema: z.object({
    date: z.string(),
    text: z.string(),
    href: z.string().optional(),
  }),
});

/* ── Awards, fellowships, grants ───────────────────────────────── */
const awards = defineCollection({
  loader: file('./src/content/awards.yaml'),
  schema: z.object({
    title: z.string(),
    org: z.string(),
    year: z.string(),
    category: z.enum(['fellowship', 'scholarship', 'competition', 'team-grant', 'startup-investment', 'entrepreneurship', 'recognition']),
    scope: z.enum(['individual', 'team']),
    amount: z.string().optional(),
    description: z.string(),
    href: z.string().optional(),
    featured: z.boolean().default(false),
  }),
});

/* ── Professional experience ───────────────────────────────────── */
const experience = defineCollection({
  loader: file('./src/content/experience.yaml'),
  schema: z.object({
    org: z.string(),
    role: z.string(),
    start: z.string(),
    end: z.string().optional(),
    location: z.string().optional(),
    kind: z.enum(['work', 'internship', 'research', 'leadership', 'education']),
    summary: z.string(),
  }),
});

const press = defineCollection({
  loader: file('./src/content/press.yaml'),
  schema: z.object({
    date: z.string(),
    outlet: z.string(),
    kind: z.enum(['article', 'post', 'video', 'interview']),
    title: z.string(),
    note: z.string().optional(),
    href: z.url(),
  }),
});

export const collections = { research, projects, publications, talks, news, awards, experience, press };
