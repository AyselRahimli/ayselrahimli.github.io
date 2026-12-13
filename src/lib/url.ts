/** Prefix an internal path with the configured base so links work on any host. */
export function url(path: string): string {
  if (/^(https?:|mailto:|#)/.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${base}${p}`;
}

export function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2026-11" → "Nov 2026"; "2026" → "2026"; "2026-11-20" → "20 Nov 2026" */
export function fmtDate(d: string | Date, withDay = false): string {
  const s = d instanceof Date ? d.toISOString().slice(0, 10) : d;
  const [y, m, day] = s.split('-');
  if (!m) return y;
  const month = MONTHS[Number(m) - 1];
  return withDay && day ? `${Number(day)} ${month} ${y}` : `${month} ${y}`;
}

/** Compare against build date so future items are never shown as completed. */
export function isFuture(d: string): boolean {
  return d > new Date().toISOString().slice(0, 10);
}
