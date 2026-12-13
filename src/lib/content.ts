import { getCollection } from 'astro:content';

export const byDateDesc = <T extends { data: { date: string } }>(a: T, b: T) => b.data.date.localeCompare(a.data.date);

export async function getProjects() {
  return (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
}
export async function getPublications() {
  const order = { accepted: 0, published: 1, presented: 1, 'under-review': 2, 'in-preparation': 3 } as const;
  const typeRank = { 'full-paper': 0, 'journal-article': 0, 'short-paper': 1, poster: 2, 'student-paper': 3, preprint: 4 } as const;
  return (await getCollection('publications')).sort(
    (a, b) =>
      b.data.year - a.data.year || typeRank[a.data.type] - typeRank[b.data.type] || order[a.data.status] - order[b.data.status],
  );
}
export async function getNews() {
  return (await getCollection('news')).sort(byDateDesc);
}
export async function getTalks() {
  return (await getCollection('talks')).sort(byDateDesc);
}
export async function getResearch() {
  return (await getCollection('research')).sort((a, b) => a.data.order - b.data.order);
}
