/**
 * Global site settings. Edit here — no component changes needed.
 * Leave `email` empty until a public contact address is approved.
 */
export const SITE = {
  name: 'Aysel Rahimli',
  title: 'Aysel Rahimli | AI Research',
  role: 'AI Researcher & Engineer',
  tagline: 'Building intelligent systems we can understand, trust, and rely on.',
  description:
    'Research portfolio of Aysel Rahimli: trustworthy AI, multi-agent systems, geometric and quantum machine learning, and human-centred intelligent systems.',
  location: 'Baku, Azerbaijan',
  email: 'aysel.rahimli.std@bhos.edu.az' as string,
  links: {
    github: 'https://github.com/AyselRahimli',
    linkedin: 'https://www.linkedin.com/in/aysel-rahimli/',
    scholar: '' as string,
    orcid: 'https://orcid.org/0009-0005-8952-5472' as string,
    openreview: 'https://openreview.net/profile?id=~Aysel_Rahimli2',
  },
  /** Path (relative to /public) of the public CV PDF. Empty = not yet approved. */
  cvPdf: '' as string,
  locale: 'en',
} as const;

export const NAV = [
  { href: '/research/', label: 'Research' },
  { href: '/publications/', label: 'Publications' },
  { href: '/talks/', label: 'Talks' },
  { href: '/impact/', label: 'Impact' },
  { href: '/about/', label: 'About' },
  { href: '/cv/', label: 'CV' },
] as const;

/** Encode an email as HTML entities: a light deterrent against naive scrapers. */
export function obfuscate(s: string): string {
  return [...s].map((c) => `&#${c.charCodeAt(0)};`).join('');
}

export const INTRO =
  'I study how intelligent systems reason, collaborate and fail, from multi-agent LLM systems I build and stress-test in security operations to symmetry-preserving quantum and graph learning.';
